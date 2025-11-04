import * as React from 'react';

export type QrResult = {
    data: string;
    raw?: any;
};

export interface CameraProps {
    facing?: 'back' | 'front';
    style?: any;
}

export type OnQrRead = (result: QrResult) => void;

export interface CameraProviderProps extends CameraProps {
    onFrame?: (frame: any) => void;
}

export interface QrScannerProvider {
    start?: () => Promise<void> | void;
    stop?: () => Promise<void> | void;
    subscribe?: (cb: (r: QrResult) => void) => () => void;
    // optional render helper for provider-driven UI
    render?: (props: { facing?: 'back' | 'front'; style?: any }) => React.ReactElement | null;
}
