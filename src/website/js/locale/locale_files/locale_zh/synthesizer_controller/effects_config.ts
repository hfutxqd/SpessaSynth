export const effectsConfig = {
    button: {
        title: "效果配置",
        description: "配置合唱、混响效果和自定义颤音"
    },
    reverbConfig: {
        title: "混响配置",
        description: "配置混响处理器",
        impulseResponse: {
            title: "脉冲响应",
            description: "选择卷积混响的脉冲响应"
        }
    },

    chorusConfig: {
        title: "合唱配置",
        description: "配置合唱处理器",
        nodesAmount: {
            title: "节点数量",
            description: "每个立体声通道使用的延迟节点数量"
        },
        defaultDelay: {
            title: "延迟 (秒)",
            description: "第一个节点的延迟时间（秒）"
        },
        delayVariation: {
            title: "延迟递增 (秒)",
            description: "第一个节点之后每个延迟节点的递增量（秒）"
        },
        stereoDifference: {
            title: "立体声差异 (秒)",
            description:
                "两个声道之间的延迟差异（添加到左声道，从右声道减去）"
        },
        oscillatorFrequency: {
            title: "LFO 频率 (Hz)",
            description:
                "第一个延迟节点的 LFO 频率（赫兹）。LFO 控制延迟时间。"
        },
        frequencyVariation: {
            title: "LFO 递增 (Hz)",
            description: "第一个 LFO 之后每个 LFO 频率的递增量（赫兹）"
        },
        oscillatorGain: {
            title: "LFO 增益 (秒)",
            description: "LFO 对延迟节点中延迟时间的影响量（秒）"
        },
        apply: {
            title: "应用",
            description: "应用所选设置"
        }
    }
};
