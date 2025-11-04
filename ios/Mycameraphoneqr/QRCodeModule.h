#import <React/RCTBridgeModule.h>
#import <React/RCTEventEmitter.h>
#import <UIKit/UIKit.h>

@interface QRCodeModule : NSObject <RCTBridgeModule, UINavigationControllerDelegate, UIImagePickerControllerDelegate>

@end
