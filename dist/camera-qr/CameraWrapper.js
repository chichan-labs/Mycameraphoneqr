"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CameraWrapper = void 0;
const react_1 = __importDefault(require("react"));
const react_native_1 = require("react-native");
const CameraWrapper = ({ provider, facing = 'back', style }) => {
    // Si se inyecta un provider nativo, delegamos el render
    if (provider && typeof provider.render === 'function') {
        return provider.render({ facing, style });
    }
    return (react_1.default.createElement(react_native_1.View, { style: [styles.container, style] },
        react_1.default.createElement(react_native_1.Text, null, "Camera placeholder (provider not injected)")));
};
exports.CameraWrapper = CameraWrapper;
const styles = react_native_1.StyleSheet.create({
    container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
