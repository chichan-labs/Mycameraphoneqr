"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MockProvider = exports.QrReader = exports.CameraWrapper = void 0;
__exportStar(require("./types"), exports);
var CameraWrapper_1 = require("./CameraWrapper");
Object.defineProperty(exports, "CameraWrapper", { enumerable: true, get: function () { return CameraWrapper_1.CameraWrapper; } });
var QrReader_1 = require("./QrReader");
Object.defineProperty(exports, "QrReader", { enumerable: true, get: function () { return QrReader_1.QrReader; } });
var MockProvider_1 = require("./providers/MockProvider");
Object.defineProperty(exports, "MockProvider", { enumerable: true, get: function () { return MockProvider_1.MockProvider; } });
