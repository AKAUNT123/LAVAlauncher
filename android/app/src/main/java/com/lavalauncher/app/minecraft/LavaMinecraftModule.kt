package com.lavalauncher.app.minecraft

import android.content.Context
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.WritableMap
import com.facebook.react.module.annotations.ReactModule
import com.facebook.react.bridge.ReactMethod
import com.lavalauncher.lava.LavaBoostEngine
import com.tungsten.fclauncher.FCLauncher
import com.tungsten.fclauncher.FCLConfig
import com.tungsten.fclauncher.bridge.FCLBridge
import com.tungsten.fclauncher.utils.FCLPath
import com.tungsten.fclcore.auth.AuthInfo
import java.util.UUID
import com.tungsten.fclcore.download.BMCLAPIDownloadProvider
import com.tungsten.fclcore.download.DefaultDependencyManager
import com.tungsten.fclcore.download.DefaultCacheRepository
import com.tungsten.fclcore.download.game.GameRemoteVersion
import com.tungsten.fclcore.download.game.GameVersionList
import com.tungsten.fclcore.game.DefaultGameRepository
import com.tungsten.fclcore.game.GameRepository
import com.tungsten.fclcore.game.JavaVersion
import com.tungsten.fclcore.game.LaunchOptions
import com.tungsten.fclcore.game.Version
import com.tungsten.fclcore.launch.DefaultLauncher
import com.tungsten.fclcore.task.Task
import com.tungsten.fclcore.util.Logging
import java.io.File
import java.util.concurrent.CompletableFuture
import java.util.logging.Level

@ReactModule(name = "LavaMinecraftModule")
class LavaMinecraftModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    override fun getName() = "LavaMinecraftModule"

    private val gameRepository: GameRepository = DefaultGameRepository(File(FCLPath.PRIVATE_COMMON_DIR))
    private val cacheRepository = DefaultCacheRepository()
    private val downloadProvider = BMCLAPIDownloadProvider("https://bmclapi2.bangbang93.com")
    private val dependencyManager = DefaultDependencyManager(
        gameRepository as DefaultGameRepository,
        downloadProvider,
        cacheRepository
    )
    private val gameVersionList = downloadProvider.getVersionListById("game") as GameVersionList

    init {
        FCLPath.loadPaths(reactContext)
    }

    @ReactMethod
    fun launchMinecraft(versionId: String, promise: Promise) {
        reactContext.runOnUiThread {
            try {
                val version = gameRepository.getVersion(versionId) ?: throw IllegalStateException("Version $versionId not found")

                val authInfo = AuthInfo("Player", UUID.randomUUID(), UUID.randomUUID().toString(), AuthInfo.USER_TYPE_MSA, "{}")

                val settings = LavaBoostEngine.compute(2048, 4, "SMART_AUTO")

                val options = LaunchOptions.Builder()
                    .setJava(JavaVersion.JAVA_AUTO)
                    .setMaxMemory(settings.heapMb)
                    .setMinMemory(settings.heapMb / 2)
                    .setWidth(1280)
                    .setHeight(720)
                    .setRenderer(FCLConfig.Renderer.RENDERER_GL4ES)
                    .setGameDir(File(FCLPath.PRIVATE_COMMON_DIR, versionId))
                    .setServerIp(null)
                    .setGameArguments(settings.gameArgs)
                    .setJavaArguments(settings.jvmArgs)
                    .setJavaAgents(emptyList())
                    .setOverrideJavaArguments(emptyList())
                    .setBEGesture(false)
                    .setPojavBigCore(true)
                    .setVkDriverSystem(false)
                    .setVersionName(versionId)
                    .setProfileName("LavaLauncher")
                    .setVersionType("release")
                    .create()

                val launcher = DefaultLauncher(reactContext, gameRepository, version, authInfo, options)
                val bridge = launcher.launch()

                val map = WritableMap()
                map.putString("status", "launched")
                map.putString("logPath", bridge.logPath)
                promise.resolve(map)

            } catch (e: Exception) {
                Logging.LOG.log(Level.SEVERE, "Failed to launch Minecraft", e)
                promise.reject("LAUNCH_FAILED", e.message ?: "Unknown error")
            }
        }
    }

    @ReactMethod
    fun launchMinecraftWithNickname(versionId: String, nickname: String, promise: Promise) {
        reactContext.runOnUiThread {
            try {
                val version = gameRepository.getVersion(versionId) ?: throw IllegalStateException("Version $versionId not found")

                val authInfo = AuthInfo(nickname, UUID.randomUUID(), UUID.randomUUID().toString(), AuthInfo.USER_TYPE_MSA, "{}")

                val settings = LavaBoostEngine.compute(2048, 4, "SMART_AUTO")

                val options = LaunchOptions.Builder()
                    .setJava(JavaVersion.JAVA_AUTO)
                    .setMaxMemory(settings.heapMb)
                    .setMinMemory(settings.heapMb / 2)
                    .setWidth(1280)
                    .setHeight(720)
                    .setRenderer(FCLConfig.Renderer.RENDERER_GL4ES)
                    .setGameDir(File(FCLPath.PRIVATE_COMMON_DIR, versionId))
                    .setServerIp(null)
                    .setGameArguments(settings.gameArgs)
                    .setJavaArguments(settings.jvmArgs)
                    .setJavaAgents(emptyList())
                    .setOverrideJavaArguments(emptyList())
                    .setBEGesture(false)
                    .setPojavBigCore(true)
                    .setVkDriverSystem(false)
                    .setVersionName(versionId)
                    .setProfileName("LavaLauncher")
                    .setVersionType("release")
                    .create()

                val launcher = DefaultLauncher(reactContext, gameRepository, version, authInfo, options)
                val bridge = launcher.launch()

                val map = WritableMap()
                map.putString("status", "launched")
                map.putString("logPath", bridge.logPath)
                promise.resolve(map)

            } catch (e: Exception) {
                Logging.LOG.log(Level.SEVERE, "Failed to launch Minecraft", e)
                promise.reject("LAUNCH_FAILED", e.message ?: "Unknown error")
            }
        }
    }

    @ReactMethod
    fun getMinecraftVersion(promise: Promise) {
        val versions = gameRepository.getVersions()
        if (versions.isNotEmpty()) {
            promise.resolve(versions.first().id)
        } else {
            promise.resolve("1.21.4")
        }
    }

    @ReactMethod
    fun isMinecraftInstalled(promise: Promise) {
        val versions = gameRepository.getVersions()
        promise.resolve(versions.isNotEmpty())
    }

    @ReactMethod
    fun installMinecraft(versionId: String, promise: Promise) {
        reactContext.runOnUiThread {
            try {
                // Load version list if not loaded
                gameVersionList.loadAsync().thenCompose { _ ->
                    gameVersionList.refreshAsync()
                }.thenAcceptAsync { _ ->
                    // Find the remote version for the requested game version
                    val remoteVersions = gameVersionList.getVersions(versionId)
                    val remoteVersion = remoteVersions.firstOrNull { it.selfVersion == versionId || it.fullVersion == versionId }
                        ?: throw IllegalStateException("Version $versionId not found in version list")

                    // Get install task
                    val baseVersion = Version(versionId)
                    val installTask = remoteVersion.getInstallTask(dependencyManager, baseVersion)

                    // Execute install task asynchronously
                    CompletableFuture.supplyAsync {
                        installTask.execute()
                        installTask.getResult()
                    }.thenAccept { installedVersion ->
                        val map = WritableMap()
                        map.putString("status", "installed")
                        map.putString("versionId", installedVersion.id)
                        promise.resolve(map)
                    }.exceptionally { ex ->
                        Logging.LOG.log(Level.SEVERE, "Failed to install Minecraft", ex)
                        promise.reject("INSTALL_FAILED", ex.cause?.message ?: ex.message ?: "Unknown error")
                        null
                    }
                }.exceptionally { ex ->
                    Logging.LOG.log(Level.SEVERE, "Failed to load version list", ex)
                    promise.reject("INSTALL_FAILED", ex.cause?.message ?: ex.message ?: "Unknown error")
                    null
                }

            } catch (e: Exception) {
                Logging.LOG.log(Level.SEVERE, "Failed to start install", e)
                promise.reject("INSTALL_FAILED", e.message ?: "Unknown error")
            }
        }
    }

    @ReactMethod
    fun checkGameCompletion(versionId: String, promise: Promise) {
        reactContext.runOnUiThread {
            try {
                val version = gameRepository.getVersion(versionId) ?: throw IllegalStateException("Version $versionId not found")

                // Use FCL's built-in checkGameCompletionAsync which checks:
                // - Version JAR
                // - Assets (index + objects)
                // - Libraries
                // - Patches (OptiFine, Forge, etc.)
                val completionTask = dependencyManager.checkGameCompletionAsync(version, true)

                CompletableFuture.supplyAsync {
                    completionTask.execute()
                    completionTask.getResult()
                }.thenAccept { _ ->
                    val map = WritableMap()
                    map.putBoolean("complete", true)
                    map.putString("status", "complete")
                    promise.resolve(map)
                }.exceptionally { ex ->
                    val map = WritableMap()
                    map.putBoolean("complete", false)
                    map.putString("status", "incomplete")
                    map.putString("missingFiles", ex.cause?.message ?: ex.message ?: "Unknown error")
                    promise.resolve(map)
                    null
                }

            } catch (e: Exception) {
                Logging.LOG.log(Level.SEVERE, "Failed to check game completion", e)
                promise.reject("CHECK_FAILED", e.message ?: "Unknown error")
            }
        }
    }

    @ReactMethod
    fun getLavaBoostSettings(ramMb: Int, cores: Int, profileName: String?, promise: Promise) {
        val settings = LavaBoostEngine.compute(ramMb, cores, profileName)
        val map = WritableMap()
        map.putInt("heapMb", settings.heapMb)
        map.putInt("renderDistance", settings.renderDistance)
        map.putInt("simulationDistance", settings.simulationDistance)
        map.putInt("chunkLoadLimit", settings.chunkLoadLimit)
        map.putInt("cpuThreads", settings.cpuThreads)
        map.putString("profile", profileName ?: "")
        promise.resolve(map)
    }

    @ReactMethod
    fun getAvailableVersions(promise: Promise) {
        reactContext.runOnUiThread {
            try {
                gameVersionList.loadAsync().thenCompose { _ ->
                    gameVersionList.refreshAsync()
                }.thenAcceptAsync { _ ->
                    val versionsArray = com.facebook.react.bridge.Arguments.createArray()
                    // Get all game versions from the version list
                    val allVersions = gameVersionList.versions.keys().toMutableList()
                    allVersions.sortDescending()
                    for (version in allVersions.take(30)) {
                        versionsArray.pushString(version)
                    }
                    val map = WritableMap()
                    map.putArray("versions", versionsArray)
                    promise.resolve(map)
                }.exceptionally { ex ->
                    Logging.LOG.log(Level.SEVERE, "Failed to get available versions", ex)
                    val map = WritableMap()
                    val versionsArray = com.facebook.react.bridge.Arguments.createArray()
                    val fallbackVersions = listOf(
                        "1.21.4", "1.21.3", "1.21.2", "1.21.1", "1.21",
                        "1.20.6", "1.20.5", "1.20.4", "1.20.3", "1.20.2", "1.20.1", "1.20",
                        "1.19.4", "1.19.3", "1.19.2", "1.19.1", "1.19",
                        "1.18.2", "1.18.1", "1.18",
                        "1.17.1", "1.17",
                        "1.16.5", "1.16.4", "1.16.3", "1.16.2", "1.16.1", "1.16"
                    )
                    for (v in fallbackVersions) versionsArray.pushString(v)
                    map.putArray("versions", versionsArray)
                    promise.resolve(map)
                    null
                }
            } catch (e: Exception) {
                Logging.LOG.log(Level.SEVERE, "Failed to get available versions", e)
                promise.reject("VERSIONS_FAILED", e.message ?: "Unknown error")
            }
        }
    }
}