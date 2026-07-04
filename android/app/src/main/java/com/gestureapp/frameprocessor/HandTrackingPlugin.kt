package com.gestureapp.frameprocessor

import android.content.Context
import android.graphics.Bitmap
import android.os.SystemClock
import android.util.Log
import com.facebook.react.bridge.ReactApplicationContext
import com.google.mediapipe.framework.image.BitmapImageBuilder
import com.google.mediapipe.framework.image.MPImage
import com.google.mediapipe.tasks.core.BaseOptions
import com.google.mediapipe.tasks.vision.core.RunningMode
import com.google.mediapipe.tasks.vision.handlandmarker.HandLandmarker
import com.mrousavy.camera.core.FrameInvalidError
import com.mrousavy.camera.frameprocessors.Frame
import com.mrousavy.camera.frameprocessors.FrameProcessorPlugin
import com.mrousavy.camera.frameprocessors.VisionCameraProxy
import java.util.concurrent.locks.ReentrantLock
import kotlin.concurrent.withLock

class HandTrackingPlugin(proxy: VisionCameraProxy, options: Map<String, Any>?) : FrameProcessorPlugin() {

    private var handLandmarker: HandLandmarker? = null
    private val lock = ReentrantLock()

    init {
        try {
            val context = proxy.context
            val baseOptionsBuilder = BaseOptions.builder().setModelAssetPath("hand_landmarker.task")
            val baseOptions = baseOptionsBuilder.build()
            
            val optionsBuilder = HandLandmarker.HandLandmarkerOptions.builder()
                .setBaseOptions(baseOptions)
                .setMinHandDetectionConfidence(0.5f)
                .setMinTrackingConfidence(0.5f)
                .setMinHandPresenceConfidence(0.5f)
                .setNumHands(2)
                .setRunningMode(RunningMode.IMAGE)

            handLandmarker = HandLandmarker.createFromOptions(context, optionsBuilder.build())
        } catch (e: Exception) {
            Log.e("HandTrackingPlugin", "Error initializing MediaPipe", e)
        }
    }

    override fun callback(frame: Frame, arguments: Map<String, Any>?): Any? {
        if (handLandmarker == null) {
            return null
        }

        try {
            val bitmap = frame.imageProxy.toBitmap()
            val mpImage = BitmapImageBuilder(bitmap).build()
            
            val result = lock.withLock {
                handLandmarker?.detect(mpImage)
            }

            val resultList = mutableListOf<Map<String, Any>>()
            
            result?.let { handLandmarkerResult ->
                val landmarksList = handLandmarkerResult.landmarks()
                val handednessList = handLandmarkerResult.handednesses()
                
                for (i in landmarksList.indices) {
                    val landmarks = landmarksList[i]
                    val handedness = handednessList[i].firstOrNull()
                    
                    val points = mutableListOf<Map<String, Float>>()
                    for (landmark in landmarks) {
                        points.add(mapOf(
                            "x" to landmark.x(),
                            "y" to landmark.y(),
                            "z" to landmark.z()
                        ))
                    }
                    
                    val handMap = mapOf(
                        "landmarks" to points,
                        "handedness" to (handedness?.categoryName() ?: "Unknown"),
                        "score" to (handedness?.score() ?: 0f)
                    )
                    resultList.add(handMap)
                }
            }

            return resultList
        } catch (e: FrameInvalidError) {
            Log.e("HandTrackingPlugin", "Frame is invalid", e)
            return null
        } catch (e: Exception) {
            Log.e("HandTrackingPlugin", "Error processing frame", e)
            return null
        }
    }
}
