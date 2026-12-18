package com.lavalauncher.lava

import android.content.Context
import android.os.PowerManager

object LavaThermal {
    fun currentTempC(context: Context): Double {
        val pm = context.getSystemService(Context.POWER_SERVICE) as? PowerManager ?: return -1.0
        return try { pm.currentTemperature } catch (e: Exception) { -1.0 }
    }
}
