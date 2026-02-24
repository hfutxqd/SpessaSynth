export const rendererSettingsLocale = {
    title: "渲染器设置",

    mode: {
        title: "可视化模式",
        description: "更改通道的可视化模式",
        waveforms: "波形",
        spectrumSplit: "分离频谱",
        spectrum: "频谱",
        filledWaveforms: "填充波形"
    },

    noteFallingTime: {
        title: "音符下落时间（毫秒）",
        description: "音符下落的速度（视觉效果）"
    },

    noteAfterTriggerTime: {
        title: "音符触发后时间（毫秒）",
        description:
            "音符触发后继续下落的时间。设为零表示音符在底部触发"
    },

    waveformThickness: {
        title: "波形线条粗细 (px)",
        description: "波形线条的粗细程度"
    },

    waveformSampleSize: {
        title: "采样大小",
        description:
            "可视化的精细程度（注意：较高的值可能影响性能）。同时请注意，较高的值会给音频添加延迟以同步波形与音频"
    },

    waveformAmplifier: {
        title: "放大器",
        description: "可视化效果的鲜明程度"
    },

    toggleExponentialGain: {
        title: "启用指数增益",
        description:
            "使用指数曲线而非线性曲线计算高度，使增益差异更加明显"
    },

    toggleDynamicGain: {
        title: "启用动态增益",
        description:
            "自动调整增益，使最高点始终触及显示区域的顶部"
    },

    toggleLogarithmicFrequency: {
        title: "启用对数频率",
        description:
            "以对数方式分布频率分区，而非线性方式。推荐启用"
    },

    toggleWaveformsRendering: {
        title: "启用波形渲染",
        description:
            "启用渲染通道波形（显示音频的彩色线条）"
    },

    toggleNotesRendering: {
        title: "启用音符渲染",
        description: "启用播放 MIDI 文件时下落音符的渲染"
    },

    toggleDrawingActiveNotes: {
        title: "启用绘制活动音符",
        description: "启用音符被按下时的亮起和发光效果"
    },

    toggleDrawingVisualPitch: {
        title: "启用绘制可视弯音",
        description: "启用在应用弯音轮时音符向左或向右滑动的效果"
    },

    toggleRenderingDotDisplay: {
        title: "启用绘制点阵显示",
        description: "启用绘制 GS/XG 点阵显示消息"
    },

    toggleStabilizeWaveforms: {
        title: "稳定波形",
        description: "启用示波器触发"
    }
};
