import { NativeModules, Platform } from 'react-native';

const { QRCodeModule } = NativeModules as any;

export type NativeQrResult = { data: string } | null;

export async function pickAndDecodeNative(): Promise<NativeQrResult> {
    if (!QRCodeModule || !QRCodeModule.pickAndDecode) {
        throw new Error('Native QRCodeModule.pickAndDecode not available on this platform');
    }
    const res = await QRCodeModule.pickAndDecode();
    // res might be null or object { data }
    return res;
}

export async function generateQrNative(text: string): Promise<string> {
    if (!QRCodeModule || !QRCodeModule.generateQr) {
        throw new Error('Native QRCodeModule.generateQr not available on this platform');
    }
    const uri = await QRCodeModule.generateQr(text);
    return uri;
}
