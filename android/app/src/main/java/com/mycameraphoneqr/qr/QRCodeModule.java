package com.mycameraphoneqr.qr;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.Bitmap.Config;
import android.net.Uri;
import android.util.Base64;

import com.facebook.react.bridge.ActivityEventListener;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableMap;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;

// NOTE: This module references ZXing classes (com.google.zxing.*).
// You must include ZXing core sources in the Android project under
// android/app/src/main/java/com/google/zxing or add ZXing as a Gradle dependency.

public class QRCodeModule extends ReactContextBaseJavaModule implements ActivityEventListener {
  private static final int PICK_IMAGE_REQUEST = 0x1001;
  private Promise mPromise;

  public QRCodeModule(ReactApplicationContext reactContext) {
    super(reactContext);
    reactContext.addActivityEventListener(this);
  }

  @Override
  public String getName() {
    return "QRCodeModule";
  }

  @ReactMethod
  public void pickAndDecode(Promise promise) {
    Activity current = getCurrentActivity();
    if (current == null) {
      promise.reject("no_activity", "No current activity");
      return;
    }

    mPromise = promise;
    try {
      Intent intent = new Intent(Intent.ACTION_PICK);
      intent.setType("image/*");
      current.startActivityForResult(intent, PICK_IMAGE_REQUEST);
    } catch (Exception e) {
      mPromise = null;
      promise.reject("intent_error", e.getMessage());
    }
  }

  @ReactMethod
  public void generateQr(String text, Promise promise) {
    // Uses ZXing QRCodeWriter if available
    try {
      // ZXing classes expected: com.google.zxing.qrcode.QRCodeWriter, com.google.zxing.common.BitMatrix
      com.google.zxing.qrcode.QRCodeWriter writer = new com.google.zxing.qrcode.QRCodeWriter();
      com.google.zxing.common.BitMatrix bitMatrix = writer.encode(text, com.google.zxing.BarcodeFormat.QR_CODE, 256, 256);

      int width = bitMatrix.getWidth();
      int height = bitMatrix.getHeight();
      Bitmap bmp = Bitmap.createBitmap(width, height, Config.ARGB_8888);
      for (int x = 0; x < width; x++) {
        for (int y = 0; y < height; y++) {
          bmp.setPixel(x, y, bitMatrix.get(x, y) ? 0xFF000000 : 0xFFFFFFFF);
        }
      }

      ByteArrayOutputStream baos = new ByteArrayOutputStream();
      bmp.compress(Bitmap.CompressFormat.PNG, 100, baos);
      byte[] bytes = baos.toByteArray();
      String base64 = Base64.encodeToString(bytes, Base64.NO_WRAP);
      String uri = "data:image/png;base64," + base64;
      promise.resolve(uri);
    } catch (Exception e) {
      promise.reject("gen_error", e.getMessage());
    }
  }

  @Override
  public void onActivityResult(Activity activity, int requestCode, int resultCode, Intent data) {
    if (requestCode != PICK_IMAGE_REQUEST) return;

    if (mPromise == null) return;

    if (resultCode != Activity.RESULT_OK) {
      mPromise.resolve(null);
      mPromise = null;
      return;
    }

    try {
      Uri uri = data.getData();
      InputStream is = activity.getContentResolver().openInputStream(uri);
      Bitmap bitmap = android.graphics.BitmapFactory.decodeStream(is);
      is.close();

      // Convert bitmap to luminance source expected by ZXing
      int width = bitmap.getWidth();
      int height = bitmap.getHeight();
      int[] pixels = new int[width * height];
      bitmap.getPixels(pixels, 0, width, 0, 0, width, height);

      // ZXing luminance source
      com.google.zxing.RGBLuminanceSource source = new com.google.zxing.RGBLuminanceSource(width, height, pixels);
      com.google.zxing.BinaryBitmap binaryBitmap = new com.google.zxing.BinaryBitmap(new com.google.zxing.common.HybridBinarizer(source));
      com.google.zxing.Reader reader = new com.google.zxing.qrcode.QRCodeReader();
      com.google.zxing.Result result = reader.decode(binaryBitmap);
      if (result != null) {
        WritableMap map = Arguments.createMap();
        map.putString("data", result.getText());
        mPromise.resolve(map.toHashMap());
      } else {
        mPromise.resolve(null);
      }
    } catch (Exception e) {
      mPromise.reject("decode_error", e.getMessage());
    }

    mPromise = null;
  }

  @Override
  public void onNewIntent(Intent intent) {
    // no-op
  }
}
