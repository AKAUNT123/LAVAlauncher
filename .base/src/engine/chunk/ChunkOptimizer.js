/**
 * LAVA Performance Engine — Extreme Chunk Optimization
 * Optimizes chunk loading, generation, and mesh building
 */

class ChunkOptimizer {
  constructor(config) {
    this.config = config;
    this.currentChunkLoadLimit = config.maxLoadedChunks;
    this.currentGenerationTasks = config.maxGenerationTasks;
    this.isInitialized = false;
    this.chunkQueue = [];
    this.processedChunks = new Set();
  }

  /**
   * Initialize chunk optimization
   */
  async initialize() {
    this.isInitialized = true;
    console.log('[LAVA Chunk] Initialized');
  }

  /**
   * Set max loaded chunks (public)
   */
  setMaxLoadedChunks(limit) {
    this._setChunkLoadLimit(limit);
  }

  /**
   * Get current max loaded chunks
   */
  getMaxLoadedChunks() {
    return this.currentChunkLoadLimit;
  }

  /**
   * Set chunk load limit
   */
  _setChunkLoadLimit(limit) {
    this.currentChunkLoadLimit = Math.max(
      16,
      Math.min(128, limit)
    );
  }

  /**
   * Set max generation tasks (public)
   */
  setMaxGenerationTasks(limit) {
    this._setGenerationTasks(limit);
  }

  /**
   * Set generation task limit
   */
  _setGenerationTasks(limit) {
    this.currentGenerationTasks = Math.max(
      1,
      Math.min(8, limit)
    );
  }

  /**
   * Optimize chunk loading
   */
  optimizeChunkLoading() {
    // Reduce chunk load limit
    this._setChunkLoadLimit(this.config.maxLoadedChunks);
    
    // Limit generation tasks
    this._setGenerationTasks(this.config.maxGenerationTasks);
    
    // Enable priority loading
    this.config.chunkLoadPriority = 'nearest-first';
    
    // Enable batch mesh building
    this.config.meshBuildBatchSize = 8;
    
    // Limit background tasks
    this.config.backgroundTaskLimit = 3;
    
    console.log('[LAVA Chunk] Chunk loading optimized');
  }

  /**
   * Reduce chunk load for low FPS
   */
  reduceChunkLoad() {
    this._setChunkLoadLimit(32);
    this._setGenerationTasks(1);
    this.config.backgroundTaskLimit = 1;
    console.log('[LAVA Chunk] Chunk load reduced for low FPS');
  }

  /**
   * Increase chunk load for high FPS
   */
   increaseChunkLoad() {
    this._setChunkLoadLimit(64);
    this._setGenerationTasks(2);
    this.config.backgroundTaskLimit = 3;
    console.log('[LAVA Chunk] Chunk load increased for high FPS');
  }

  /**
   * Add chunk to queue
   */
  addToQueue(chunk) {
    if (this.chunkQueue.length < 100) {
      this.chunkQueue.push(chunk);
    }
  }

  /**
   * Process chunk queue
   */
  processQueue() {
    const toProcess = this.chunkQueue.splice(0, this.config.maxGenerationTasks);
    toProcess.forEach(chunk => {
      this.processedChunks.add(chunk);
    });
  }

  /**
   * Clear processed chunks
   */
  clearProcessed() {
    this.processedChunks.clear();
  }

  /**
   * Get queue size
   */
  getQueueSize() {
    return this.chunkQueue.length;
  }

  /**
   * Get processed chunks count
   */
  getProcessedCount() {
    return this.processedChunks.size;
  }

  /**
   * Get current config
   */
  getConfig() {
    return {
      maxLoadedChunks: this.currentChunkLoadLimit,
      maxGenerationTasks: this.currentGenerationTasks,
      chunkLoadPriority: this.config.chunkLoadPriority,
      meshBuildBatchSize: this.config.meshBuildBatchSize,
      backgroundTaskLimit: this.config.backgroundTaskLimit,
      chunkGenerationRate: this.config.chunkGenerationRate,
      preventLoadSpikes: this.config.preventLoadSpikes,
      chunkQueueManagement: this.config.chunkQueueManagement
    };
  }

  /**
   * Get default config
   */
  getDefaultConfig() {
    return {
      maxLoadedChunks: this.config.maxLoadedChunks,
      maxGenerationTasks: this.config.maxGenerationTasks,
      chunkLoadPriority: this.config.chunkLoadPriority,
      meshBuildBatchSize: this.config.meshBuildBatchSize,
      backgroundTaskLimit: this.config.backgroundTaskLimit,
      chunkGenerationRate: this.config.chunkGenerationRate,
      preventLoadSpikes: this.config.preventLoadSpikes,
      chunkQueueManagement: this.config.chunkQueueManagement
    };
  }

  /**
   * Apply config
   */
  async applyConfig(config) {
    if (config.maxLoadedChunks !== undefined) {
      this._setChunkLoadLimit(config.maxLoadedChunks);
    }
    if (config.maxGenerationTasks !== undefined) {
      this._setGenerationTasks(config.maxGenerationTasks);
    }
    if (config.chunkLoadPriority !== undefined) {
      this.config.chunkLoadPriority = config.chunkLoadPriority;
    }
    if (config.meshBuildBatchSize !== undefined) {
      this.config.meshBuildBatchSize = config.meshBuildBatchSize;
    }
    if (config.backgroundTaskLimit !== undefined) {
      this.config.backgroundTaskLimit = config.backgroundTaskLimit;
    }
  }
}

export default ChunkOptimizer;
