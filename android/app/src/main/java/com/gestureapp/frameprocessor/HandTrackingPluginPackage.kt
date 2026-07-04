package com.gestureapp.frameprocessor

import com.mrousavy.camera.frameprocessors.FrameProcessorPluginRegistry
import com.facebook.react.ReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext

class HandTrackingPluginPackage {
    companion object {
        fun register() {
            FrameProcessorPluginRegistry.addFrameProcessorPlugin("detectHands") { proxy, options ->
                HandTrackingPlugin(proxy, options)
            }
        }
    }
}
