"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MockProvider = void 0;
const react_1 = __importDefault(require("react"));
const react_native_1 = require("react-native");
const MockProvider = () => {
    let subscribers = [];
    let timer = null;
    const start = async () => {
        // simulate periodic QR detections
        timer = setInterval(() => {
            const result = { data: `mock-${Date.now()}` };
            subscribers.forEach(s => s(result));
        }, 3000);
    };
    const stop = async () => {
        if (timer) {
            clearInterval(timer);
            timer = null;
        }
    };
    const subscribe = (cb) => {
        subscribers.push(cb);
        return () => {
            subscribers = subscribers.filter(s => s !== cb);
        };
    };
    const render = ({ style }) => (react_1.default.createElement(react_native_1.View, { style: style },
        react_1.default.createElement(react_native_1.Text, null, "Mock camera provider (no camera, mock events)")));
    return { start, stop, subscribe, render };
};
exports.MockProvider = MockProvider;
