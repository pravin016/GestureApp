package com.gestureapp.accessibility

import android.accessibilityservice.AccessibilityService
import android.content.Context
import android.content.Intent
import android.provider.Settings
import android.text.TextUtils
import android.util.DisplayMetrics
import android.view.WindowManager
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class AccessibilityNativeModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "AccessibilityModule"
    }

    @ReactMethod
    fun checkAccessibilityPermission(promise: Promise) {
        var isEnabled = false
        val accessibilityEnabled = Settings.Secure.getInt(
            reactApplicationContext.contentResolver,
            android.provider.Settings.Secure.ACCESSIBILITY_ENABLED, 0
        )
        if (accessibilityEnabled == 1) {
            val settingValue = Settings.Secure.getString(
                reactApplicationContext.contentResolver,
                Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES
            )
            if (settingValue != null) {
                val split = TextUtils.SimpleStringSplitter(':')
                split.setString(settingValue)
                while (split.hasNext()) {
                    val componentName = split.next()
                    if (componentName.contains(reactApplicationContext.packageName, ignoreCase = true)) {
                        isEnabled = true
                        break
                    }
                }
            }
        }
        promise.resolve(isEnabled)
    }

    @ReactMethod
    fun openAccessibilitySettings() {
        val intent = Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS)
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        reactApplicationContext.startActivity(intent)
    }

    @ReactMethod
    fun performAction(actionName: String, promise: Promise) {
        val service = GestureAccessibilityService.instance
        if (service == null) {
            promise.reject("SERVICE_NOT_RUNNING", "Accessibility service is not running")
            return
        }

        val actionInt = when (actionName) {
            "BACK" -> AccessibilityService.GLOBAL_ACTION_BACK
            "HOME" -> AccessibilityService.GLOBAL_ACTION_HOME
            "RECENTS" -> AccessibilityService.GLOBAL_ACTION_RECENTS
            "NOTIFICATIONS" -> AccessibilityService.GLOBAL_ACTION_NOTIFICATIONS
            "QUICK_SETTINGS" -> AccessibilityService.GLOBAL_ACTION_QUICK_SETTINGS
            else -> null
        }

        if (actionInt != null) {
            val success = service.triggerGlobalAction(actionInt)
            promise.resolve(success)
        } else {
            promise.reject("INVALID_ACTION", "Action not supported: $actionName")
        }
    }

    @ReactMethod
    fun dispatchSwipe(direction: String, promise: Promise) {
        val service = GestureAccessibilityService.instance
        if (service == null) {
            promise.reject("SERVICE_NOT_RUNNING", "Accessibility service is not running")
            return
        }

        val wm = reactApplicationContext.getSystemService(Context.WINDOW_SERVICE) as WindowManager
        val metrics = DisplayMetrics()
        wm.defaultDisplay.getMetrics(metrics)

        val width = metrics.widthPixels.toFloat()
        val height = metrics.heightPixels.toFloat()

        val startX = width / 2
        val startY = height / 2

        var endX = startX
        var endY = startY

        // Typical swipe length
        val offset = Math.min(width, height) * 0.4f

        when (direction) {
            "UP" -> endY = startY - offset // swipe up = scroll down
            "DOWN" -> endY = startY + offset // swipe down = scroll up
            "LEFT" -> endX = startX - offset
            "RIGHT" -> endX = startX + offset
        }

        service.triggerSwipe(startX, startY, endX, endY)
        promise.resolve(true)
    }

    @ReactMethod
    fun dispatchTap(promise: Promise) {
        val service = GestureAccessibilityService.instance
        if (service == null) {
            promise.reject("SERVICE_NOT_RUNNING", "Accessibility service is not running")
            return
        }
        
        val wm = reactApplicationContext.getSystemService(Context.WINDOW_SERVICE) as WindowManager
        val metrics = DisplayMetrics()
        wm.defaultDisplay.getMetrics(metrics)

        val width = metrics.widthPixels.toFloat()
        val height = metrics.heightPixels.toFloat()

        service.triggerTap(width / 2, height / 2)
        promise.resolve(true)
    }
}
