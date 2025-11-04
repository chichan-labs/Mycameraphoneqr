import React from 'react';
import { OnQrRead, QrScannerProvider } from './types';
export declare const QrReader: React.FC<{
    provider?: QrScannerProvider;
    onRead: OnQrRead;
}>;
