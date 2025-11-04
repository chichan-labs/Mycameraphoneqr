#import "QRCodeModule.h"
#import <React/RCTLog.h>
#import <React/RCTUtils.h>

@implementation QRCodeModule {
  RCTPromiseResolveBlock _resolve;
  RCTPromiseRejectBlock _reject;
}

RCT_EXPORT_MODULE(QRCodeModule);

// Helper to get root view controller
- (UIViewController *)rootViewController {
  return RCTPresentedViewController();
}

// Pick image and decode QR
RCT_EXPORT_METHOD(pickAndDecode:(RCTPromiseResolveBlock)resolve rejecter:(RCTPromiseRejectBlock)reject)
{
  dispatch_async(dispatch_get_main_queue(), ^{
    _resolve = resolve;
    _reject = reject;

    UIImagePickerController *picker = [UIImagePickerController new];
    picker.delegate = self;
    picker.sourceType = UIImagePickerControllerSourceTypePhotoLibrary;
    picker.modalPresentationStyle = UIModalPresentationFullScreen;

    UIViewController *root = [self rootViewController];
    if (root == nil) {
      reject(@"no_controller", @"No root view controller available", nil);
      return;
    }

    [root presentViewController:picker animated:YES completion:nil];
  });
}

// Generate QR from text and return base64 PNG
RCT_EXPORT_METHOD(generateQr:(NSString *)text resolver:(RCTPromiseResolveBlock)resolve rejecter:(RCTPromiseRejectBlock)reject)
{
  if (text == nil) {
    reject(@"invalid_input", @"Text is nil", nil);
    return;
  }

  @try {
    NSData *stringData = [text dataUsingEncoding:NSUTF8StringEncoding];
    CIFilter *filter = [CIFilter filterWithName:@"CIQRCodeGenerator"];
    [filter setValue:stringData forKey:@"inputMessage"];
    [filter setValue:@"M" forKey:@"inputCorrectionLevel"];

    CIImage *ciImage = filter.outputImage;
    if (!ciImage) {
      reject(@"gen_error", @"Could not generate CIImage", nil);
      return;
    }

    // Scale image up for better resolution
    CGFloat scale = 10.0f;
    CGSize extent = CGRectIntegral(ciImage.extent).size;
    size_t width = extent.width * scale;
    size_t height = extent.height * scale;

    CIContext *context = [CIContext contextWithOptions:nil];
    CGColorSpaceRef colorSpace = CGColorSpaceCreateDeviceGray();
    CGContextRef bitmapRef = CGBitmapContextCreate(nil, width, height, 8, 0, colorSpace, kCGImageAlphaNone);

    CIContext *ciContext = [CIContext contextWithOptions:nil];
    CGImageRef cgImage = [ciContext createCGImage:ciImage fromRect:ciImage.extent];

    CGContextSetInterpolationQuality(bitmapRef, kCGInterpolationNone);
    CGContextScaleCTM(bitmapRef, scale, scale);
    CGContextDrawImage(bitmapRef, CGRectMake(0,0, extent.width, extent.height), cgImage);

    CGImageRef scaled = CGBitmapContextCreateImage(bitmapRef);
    UIImage *final = [UIImage imageWithCGImage:scaled];

    NSData *pngData = UIImagePNGRepresentation(final);
    NSString *base64 = [pngData base64EncodedStringWithOptions:0];
    NSString *uri = [NSString stringWithFormat:@"data:image/png;base64,%@", base64];

    // cleanup
    CGImageRelease(cgImage);
    CGImageRelease(scaled);
    CGContextRelease(bitmapRef);
    CGColorSpaceRelease(colorSpace);

    resolve(uri);
  }
  @catch (NSException *exception) {
    reject(@"gen_exception", exception.reason, nil);
  }
}

#pragma mark - UIImagePickerControllerDelegate

- (void)imagePickerController:(UIImagePickerController *)picker didFinishPickingMediaWithInfo:(NSDictionary<NSString *,id> *)info
{
  UIImage *image = info[UIImagePickerControllerOriginalImage];
  [picker dismissViewControllerAnimated:YES completion:nil];

  if (!image) {
    if (_reject) _reject(@"no_image", @"No image selected", nil);
    return;
  }

  // Use Vision to detect barcodes
  NSData *imageData = UIImagePNGRepresentation(image);
  CIImage *ciImage = [CIImage imageWithData:imageData];
  if (!ciImage) {
    if (_reject) _reject(@"no_ciimage", @"Could not create CIImage", nil);
    return;
  }

  VNImageRequestHandler *handler = [[VNImageRequestHandler alloc] initWithCIImage:ciImage options:@{}];
  VNDetectBarcodesRequest *request = [[VNDetectBarcodesRequest alloc] initWithCompletionHandler:^(VNRequest * _Nonnull request, NSError * _Nullable error) {
    if (error) {
      if (_reject) _reject(@"vision_error", error.localizedDescription, error);
      return;
    }

    NSString *payload = nil;
    for (VNBarcodeObservation *obs in request.results) {
      if (obs.payloadStringValue) {
        payload = obs.payloadStringValue;
        break;
      }
    }

    if (payload) {
      if (_resolve) _resolve(@{@"data": payload});
    } else {
      if (_resolve) _resolve([NSNull null]);
    }
  }];

  request.symbologies = @[VNBarcodeSymbologyQR];

  NSError *vnError = nil;
  [handler performRequests:@[request] error:&vnError];
  if (vnError) {
    if (_reject) _reject(@"vision_perform_error", vnError.localizedDescription, vnError);
  }
}

- (void)imagePickerControllerDidCancel:(UIImagePickerController *)picker
{
  [picker dismissViewControllerAnimated:YES completion:nil];
  if (_resolve) _resolve([NSNull null]);
}

@end
