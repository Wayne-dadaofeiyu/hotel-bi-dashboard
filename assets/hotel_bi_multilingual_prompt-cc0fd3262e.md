---
AIGC:
    Label: "1"
    ContentProducer: 001191110102MACQD9K64018705
    ProduceID: 7623596575349014836/hotel_bi_multilingual_prompt-cc0fd3262e.md
    ReservedCode1: ""
    ContentPropagator: 001191110102MACQD9K64028705
    PropagateID: 3551900576529732#1781063152796
    ReservedCode2: ""
---
# 酒店BI大屏多语言改造提示词（英语版）

## 任务目标
将酒店集团BI大屏的数据结构从单语（中文）升级为支持中英文双语，新增英语版本。英语翻译必须符合酒店行业专业术语标准，确保前端展示格式和版式正常适配。

## 核心要求

### 1. 字段双语映射
将所有中文字段映射为对应的专业英文术语，规则如下：

| 中文术语 | 英文术语（酒店行业标准） |
|---------|------------------------|
| 今日总营收 | Today's Total Revenue |
| 同比 | YoY Growth |
| 环比 | QoQ Growth |
| 本月累计营收 | Month-to-Date Revenue |
| 年度目标完成率 | Annual Target Achievement Rate |
| 综合入住率 | Overall Occupancy Rate |
| 集群均价ADR | Cluster ADR |
| RevPAR | RevPAR (Revenue Per Available Room) |
| 集团GOP毛利率 | Group GOP Margin |
| 营收 | Revenue |
| 入住率 | Occupancy Rate |
| GOP率 | GOP Margin |
| 间数 | Room Count / Available Rooms |

### 2. 数据结构调整
在JSON结构中，为每个字段添加 `en`（英文）和 `zh`（中文）双语支持：

```json
{
  "overview": {
    "todayRevenue": {
      "value": 149000,
      "label": {
        "zh": "今日总营收",
        "en": "Today's Total Revenue"
      },
      "format": {
        "zh": "14.9万元",
        "en": "149,000 CNY"
      },
      "compare": {
        "yoy": {
          "value": 13.1,
          "label": {
            "zh": "同比",
            "en": "YoY"
          }
        },
        "qoq": {
          "value": 5.2,
          "label": {
            "zh": "环比",
            "en": "QoQ"
          }
        }
      },
      "chartType": "gauge"
    }
  }
}
```

### 3. 数字和货币格式化
- 中文环境：使用"万元"为单位，保留1位小数（如：14.9万元）
- 英文环境：使用完整数值，添加千位分隔符和货币符号（如：149,000 CNY 或 ¥149,000）
- 百分比：中英文均使用"%"符号，保留1位小数（如：86.2%）

### 4. 日期格式化
- 中文环境：YYYY年MM月DD日
- 英文环境：YYYY-MM-DD 或 DD/MM/YYYY（根据前端需求选择）

### 5. 图表类型术语标准化
| 中文 | 英文 |
|-----|------|
| 柱状图 | Bar Chart |
| 折线图 | Line Chart |
| 环形图 | Donut Chart |
| 仪表盘 | Gauge Chart |
| 进度条 | Progress Bar |
| 饼图 | Pie Chart |

### 6. 分店名称双语处理
为每个分店提供英文名称：

| 中文店名 | 英文店名 |
|---------|---------|
| 喜来登店 | Sheraton Hotel |
| 机场店 | Airport Hotel |
| 人民路店 | Renmin Road Hotel |
| 杨家坪店 | Yangjiaping Hotel |
| 万科里店 | Vanke Center Hotel |
| 国汇店 | Guohui Hotel |

JSON结构示例：
```json
{
  "name": {
    "zh": "喜来登店",
    "en": "Sheraton Hotel"
  }
}
```

### 7. 完整输出模板
请按照以下模板输出完整的双语JSON数据：

```json
{
  "meta": {
    "supportedLanguages": ["zh", "en"],
    "defaultLanguage": "zh",
    "currency": {
      "zh": "CNY",
      "en": "CNY"
    }
  },
  "overview": {
    "todayRevenue": {
      "value": 149000,
      "label": {
        "zh": "今日总营收",
        "en": "Today's Total Revenue"
      },
      "format": {
        "zh": "14.9万元",
        "en": "149,000 CNY"
      },
      "compare": {
        "yoy": {
          "value": 13.1,
          "label": {
            "zh": "同比",
            "en": "YoY"
          }
        },
        "qoq": {
          "value": 5.2,
          "label": {
            "zh": "环比",
            "en": "QoQ"
          }
        }
      },
      "chartType": "gauge"
    },
    "monthlyRevenue": {
      "value": 17880000,
      "label": {
        "zh": "本月累计营收",
        "en": "Month-to-Date Revenue"
      },
      "format": {
        "zh": "1788万元",
        "en": "17,880,000 CNY"
      },
      "targetCompletion": 86.2,
      "chartType": "progress"
    },
    "occupancyRate": {
      "value": 84.7,
      "label": {
        "zh": "综合入住率",
        "en": "Overall Occupancy Rate"
      },
      "unit": {
        "zh": "%",
        "en": "%"
      },
      "chartType": "donut"
    },
    "adr": {
      "value": 250,
      "label": {
        "zh": "集群均价ADR",
        "en": "Cluster ADR"
      },
      "unit": {
        "zh": "元",
        "en": "CNY"
      },
      "chartType": "line"
    },
    "revpar": {
      "value": 211,
      "label": {
        "zh": "RevPAR",
        "en": "RevPAR"
      },
      "unit": {
        "zh": "元",
        "en": "CNY"
      },
      "chartType": "line"
    },
    "gopMargin": {
      "value": 62.6,
      "label": {
        "zh": "集团GOP毛利率",
        "en": "Group GOP Margin"
      },
      "unit": {
        "zh": "%",
        "en": "%"
      },
      "chartType": "gauge"
    }
  },
  "hotelPerformance": {
    "chartType": "bar",
    "hotels": [
      {
        "name": {
          "zh": "喜来登店",
          "en": "Sheraton Hotel"
        },
        "rooms": {
          "label": {
            "zh": "间数",
            "en": "Room Count"
          },
          "value": 155
        },
        "revenue": {
          "label": {
            "zh": "营收",
            "en": "Revenue"
          },
          "value": 34200,
          "format": {
            "zh": "3.42万元",
            "en": "34,200 CNY"
          }
        },
        "occupancyRate": {
          "label": {
            "zh": "入住率",
            "en": "Occupancy Rate"
          },
          "value": 91.3,
          "unit": "%"
        },
        "revpar": {
          "label": {
            "zh": "RevPAR",
            "en": "RevPAR"
          },
          "value": 227,
          "unit": "CNY"
        },
        "gopMargin": {
          "label": {
            "zh": "GOP率",
            "en": "GOP Margin"
          },
          "value": 67.6,
          "unit": "%"
        }
      }
    ]
  },
  "trendData": {
    "dates": [
      "2026-06-01", "2026-06-02", ...
    ],
    "revenue": [
      {
        "label": {
          "zh": "营收",
          "en": "Revenue"
        },
        "data": [132000, 138000, ...]
      },
      {
        "label": {
          "zh": "入住率",
          "en": "Occupancy Rate"
        },
        "data": [82.3, 83.1, ...]
      },
      {
        "label": {
          "zh": "RevPAR",
          "en": "RevPAR"
        },
        "data": [198, 202, ...]
      }
    ]
  }
}
```

## 前端适配建议

### 语言切换逻辑
```javascript
// 前端语言切换示例
const currentLang = localStorage.getItem('lang') || 'zh';

function getText(labelObj) {
  return labelObj[currentLang] || labelObj['zh'];
}

function getFormat(formatObj) {
  return formatObj[currentLang] || formatObj['zh'];
}
```

### CSS字体适配
```css
/* 中文环境 */
[lang="zh"] {
  font-family: "PingFang SC", "Microsoft YaHei", sans-serif;
}

/* 英文环境 */
[lang="en"] {
  font-family: "Inter", "Helvetica Neue", Arial, sans-serif;
}
```

## 输出要求
1. 完整的JSON结构，包含所有字段的中英文双语支持
2. 数值格式符合中英文各自的习惯
3. 英文术语必须使用酒店行业专业术语
4. 确保JSON格式正确，可直接被前端解析使用

---

> 本内容由 Coze AI 生成，请遵循相关法律法规及《人工智能生成合成内容标识办法》使用与传播。
