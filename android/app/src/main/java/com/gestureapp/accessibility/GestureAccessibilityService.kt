package com.gestureapp.accessibility

import android.accessibilityservice.AccessibilityService
import android.accessibilityservice.GestureDescription
import android.content.Intent
import android.graphics.Path
import android.util.Log
import android.view.accessibility.AccessibilityEvent

class GestureAccessibilityService : AccessibilityService() {

    override fun onServiceConnected() {
        super.onServiceConnected()
        Log.d(TAG, "GestureAccessibilityService Connected")
        instance = this
    }

    override fun onAccessibilityEvent(event: AccessibilityEvent?) {
        // We don't actively listen to events for now, just perform actions.
    }

    override fun onInterrupt() {
        Log.d(TAG, "GestureAccessibilityService Interrupted")
    }

    override fun onUnbind(intent: Intent?): Boolean {
        Log.d(TAG, "GestureAccessibilityService Unbound")
        instance = null
        return super.onUnbind(intent)
    }

    fun triggerGlobalAction(action: Int): Boolean {
        return performGlobalAction(action)
    }

    fun triggerSwipe(startX: Float, startY: Float, endX: Float, endY: Float, duration: Long = 300L) {
        val path = Path()
        path.moveTo(startX, startY)
        path.lineTo(endX, endY)
        val gestureBuilder = GestureDescription.Builder()
        gestureBuilder.addStroke(GestureDescription.StrokeDescription(path, 0, duration))
        dispatchGesture(gestureBuilder.build(), object : GestureResultCallback() {
            override fun onCompleted(gestureDescription: GestureDescription?) {
                super.onCompleted(gestureDescription)
                Log.d(TAG, "Swipe completed")
            }
        }, null)
    }

    fun triggerTap(x: Float, y: Float) {
        val path = Path()
        path.moveTo(x, y)
        val gestureBuilder = GestureDescription.Builder()
        gestureBuilder.addStroke(GestureDescription.StrokeDescription(path, 0, 50L))
        dispatchGesture(gestureBuilder.build(), null, null)
    }

    companion object {
        private const val TAG = "GestureAccessService"
        var instance: GestureAccessibilityService? = null
            private set
    }
}
