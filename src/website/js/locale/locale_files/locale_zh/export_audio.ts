export const exportAudio = {
    button: {
        title: "保存音频",
        description: "将作品保存为多种格式"
    },

    formats: {
        title: "选择格式",
        formats: {
            wav: {
                button: {
                    title: "WAV 音频 (.wav)",
                    description: "将歌曲连同修改导出为 .wav 音频文件"
                },
                options: {
                    title: "WAV 导出选项",
                    description:
                        "将当前 MIDI 文件导出为 WAV，并应用通过合成器控制器进行的所有修改。",
                    confirm: "导出",
                    normalizeVolume: {
                        title: "音量标准化",
                        description:
                            "无论 MIDI 多响或多轻，都保持音量在同一水平。推荐启用。"
                    },
                    additionalTime: {
                        title: "附加时间（秒）",
                        description:
                            "歌曲结尾的附加时间，以便声音淡出。（秒）"
                    },
                    sampleRate: {
                        title: "采样率",
                        description:
                            "输出文件的采样率（Hz）。除非您知道自己在做什么，否则请保持默认值。"
                    },

                    separateChannels: {
                        title: "分离通道",
                        description:
                            "将每个通道保存为单独的文件。适用于示波器查看器等场景。请注意这将禁用混响和合唱效果。",
                        saving: {
                            title: "通道文件",
                            save: "保存通道 {0}",
                            saveAll: "全部保存"
                        }
                    },
                    loopCount: {
                        title: "循环次数",
                        description: "歌曲的循环播放次数"
                    }
                },
                exportMessage: {
                    message: "正在导出 WAV 音频...",
                    addingEffects: "正在添加效果...",
                    estimated: "剩余时间:",
                    convertWav: "正在转换为 wav..."
                }
            },

            midi: {
                button: {
                    title: "MIDI (.mid)",
                    description:
                        "导出已应用控制器和乐器更改的 MIDI 文件"
                }
            },

            soundfont: {
                button: {
                    title: "音色库 (.sf2, .sf3)",
                    description: "导出 SoundFont2 文件"
                },

                options: {
                    title: "SF 导出选项",
                    confirm: "导出",
                    trim: {
                        title: "精简",
                        description:
                            "仅导出 MIDI 文件使用的乐器和采样的精简音色库"
                    },
                    compress: {
                        title: "压缩",
                        description:
                            "如果采样未压缩，则使用有损 Ogg Vorbis 压缩。可显著减小文件大小。" +
                            "如果音色库已经是压缩格式，即使禁用此选项也不会解压缩"
                    },
                    quality: {
                        title: "压缩质量",
                        description: "压缩的质量。数值越高质量越好"
                    }
                },

                exportMessage: {
                    message: "正在导出音色库..."
                }
            },

            dls: {
                button: {
                    title: "DLS (.dls)",
                    description: "将音色库导出为 DLS 格式"
                },
                warning: {
                    title: "DLS 导出警告",
                    message:
                        "DLS 导出功能有限，对于大型复杂的音色库可能会生成损坏的文件。",
                    details: "更多信息",
                    confirm: "仍然导出"
                },

                exportMessage: {
                    message: "正在导出 DLS..."
                }
            },

            rmidi: {
                button: {
                    title: "嵌入式 MIDI (.rmi)",
                    description:
                        "将修改后的 MIDI 与嵌入的精简音色库导出为单个文件。" +
                        "请注意此格式的支持并不广泛"
                },

                progress: {
                    title: "正在导出嵌入式 MIDI...",
                    loading: "正在加载音色库和 MIDI...",
                    modifyingMIDI: "正在修改 MIDI...",
                    modifyingSoundfont:
                        "正在精简音色库...（这可能需要一些时间！）",
                    saving: "正在保存 RMIDI...",
                    done: "完成！"
                },

                options: {
                    title: "RMIDI 导出选项",
                    description:
                        "将当前音色库 + MIDI 嵌入为 RMIDI 并应用通过合成器控制器进行的所有修改。",
                    confirm: "导出",
                    compress: {
                        title: "压缩",
                        description:
                            "使用有损 Ogg Vorbis 压缩音色库。可显著减小文件大小。推荐启用。"
                    },
                    quality: {
                        title: "压缩质量",
                        description: "压缩的质量。数值越高质量越好。"
                    },
                    bankOffset: {
                        title: "Bank 偏移",
                        description:
                            "文件的 Bank 偏移量。建议值为 0。除非您知道自己在做什么，否则请勿更改。"
                    },
                    adjust: {
                        title: "调整 MIDI",
                        description:
                            "将 MIDI 文件调整为适配音色库。除非您知道自己在做什么，否则请保持开启。"
                    }
                }
            }
        },
        metadata: {
            songTitle: {
                title: "标题:",
                description: "歌曲的标题"
            },
            album: {
                title: "专辑:",
                description: "歌曲所属专辑"
            },
            artist: {
                title: "艺术家:",
                description: "歌曲的艺术家"
            },
            albumCover: {
                title: "专辑封面:",
                description: "歌曲的专辑封面"
            },
            creationDate: {
                title: "创建日期:",
                description: "歌曲的创建日期"
            },
            genre: {
                title: "流派:",
                description: "歌曲的流派"
            },
            comment: {
                title: "备注:",
                description: "歌曲的备注"
            },
            duration: {
                title: "时长:",
                description: "歌曲的时长"
            },
            subject: {
                title: "主题:",
                description: "歌曲的主题"
            },
            software: {
                title: "软件:",
                description: "用于创作歌曲的软件"
            }
        }
    }
};
