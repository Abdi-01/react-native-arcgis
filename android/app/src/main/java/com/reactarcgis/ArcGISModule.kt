package com.reactarcgis

import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.Promise
import com.esri.arcgisruntime.ArcGISRuntimeEnvironment

class ArcGISModule(reactContext: ReactApplicationContext) :
  ReactContextBaseJavaModule(reactContext) {

  override fun getName(): String = "ArcGISModule"

  @ReactMethod
  fun init(apiKey: String, promise: Promise) {
    try {
      ArcGISRuntimeEnvironment.setApiKey(apiKey)
      promise.resolve("ArcGIS initialized with API key")
    } catch (e: Exception) {
      promise.reject("INIT_ERROR", e)
    }
  }
}
