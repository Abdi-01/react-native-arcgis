package com.reactarcgis

import android.content.Context
import com.facebook.react.uimanager.SimpleViewManager
import com.facebook.react.uimanager.ThemedReactContext
import com.esri.arcgisruntime.mapping.view.MapView
import com.esri.arcgisruntime.mapping.ArcGISMap
import com.esri.arcgisruntime.mapping.BasemapStyle

class ArcGISViewManager : SimpleViewManager<MapView>() {
  override fun getName() = "ArcGISMapView"

  override fun createViewInstance(reactContext: ThemedReactContext): MapView {
    val mapView = MapView(reactContext)
    mapView.map = ArcGISMap(BasemapStyle.ARCGIS_STREETS)
    return mapView
  }
}
