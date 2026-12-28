---
title: "Vue2 + Axios 使用讯飞大模型实现图文对话"
summary: "用 Koa2 做代理，搭配 Vue 2 和 Axios，把讯飞星火的图文对话接入网页。"
date: 2025-05-06T14:37:12+08:00
tags: ["前端", "AI"]
published: true
unlisted: false
pinned: false
isPage: false
---

受同事老卢委托，近期我在一个 Vue2 项目中探索集成了 AI 对话功能。考虑到成本和便利性，讯飞星火大模型 Lite 版因其免费且不限次数的特性，成为了本次尝试的首选。下面我将详细记录整个集成过程，希望能为有类似需求的开发者提供一些参考。


<!-- more -->


## 注册与配置讯飞星火大模型

首先，我们需要在讯飞开放平台注册并配置我们的应用。

**1. 注册账号与实名认证**
访问讯飞开放平台并完成注册。注册过程相当简便直观。

<img src="/post-images/1746513936583.png" alt="注册界面" width="400" loading="lazy" />

注册成功后，务必进行微信绑定和实名认证，这是使用后续服务的前提。

**2. 应用创建与配置**
登录后，在控制台的“我的应用”界面，你会看到一个默认的应用。我们可以直接使用这个默认应用，或根据需要进行修改。

**3. 领取免费资源**
进入应用，选择“模型服务与支持”中的 Spark Lite 版本，即可领取无限量的免费 token。

<img src="/post-images/1746514880273.png" alt="领取token" width="600" loading="lazy" />

类似地，我们也可以领取一些免费的图片生成图点，用于体验图片生成功能。

<img src="/post-images/1746543689686.png" alt="图点领取" width="600" loading="lazy" />

完成以上步骤后，记下应用的 **APPID、APIKey、APISecret** 以及对话接口的 **APIPassword**，这些凭证在后续调用 API 时至关重要。

## 调试 API 参数

为了确保顺利调用，我们可以先在讯飞提供的 API 调试中心进行测试。

**1. 文本对话 API (Spark Lite)**
在星火调试中心，选择 Spark Lite 模型。既然是免费的，我们可以将各项参数（如 `max_tokens`、`temperature` 等）调整到合适的范围进行测试。

<img src="/post-images/1746515114384.png" alt="模型参数" width="800" loading="lazy" />

调试中心主要演示的是流式对话的用例。如果我们需要非流式接口，可以查阅官方的参考文档。

<img src="/post-images/1746515316767.png" alt="参考文档" width="400" loading="lazy" />

参考文档中提供了 Python 的非流式调用示例。我们可以参照其请求结构和参数，将其转换为在服务端使用 Axios 等库发送请求的形式。

<img src="/post-images/1746515470897.png" alt="非流式用例" width="400" loading="lazy" />

**2. 图片生成 API**
图片生成 API 的调用方式略有不同，它需要根据一定的规则生成签名 (Authorization)。

<img src="/post-images/1746543834951.png" alt="图片签名" width="600" loading="lazy" />

官方文档指出，这两个 API（文本对话和图片生成）都不支持跨域请求，因此我们不能直接在前端调用，而是需要通过后端服务器进行代理。接下来，我们将使用 Koa2 搭建一个 Node.js 后端代理服务。

## 搭建 Koa2 代理服务器

为了解决跨域问题并安全地管理 API 密钥，我们将在服务端设置代理。

**1. 初始化项目与依赖**
在你的项目下创建一个 `server` 文件夹，并初始化 `package.json`：

```json
{
    "name": "sparkdemo-server",
    "version": "1.0.0",
    "description": "讯飞星火API代理服务器",
    "main": "app.js",
    "scripts": {
        "start": "node app.js",
        "dev": "nodemon app.js"
    },
    "dependencies": {
        "koa": "^2.14.2",
        "koa-bodyparser": "^4.4.1",
        "koa-router": "^12.0.0",
        "koa-cors": "^0.0.16",
        "axios": "^1.5.0",
        "crypto-js": "^4.1.1"
    },
    "devDependencies": {
        "nodemon": "^3.0.1"
    }
}
```

由于图片服务需要加密签名，我们引入了 `crypto-js`。运行 `npm install` 或 `yarn install` 安装依赖。

**2. 服务器基本配置 (`app.js`)**
创建 `app.js` 文件，并配置基本的中间件和 API 信息：

```javascript
const Koa = require("koa");
const Router = require("koa-router");
const bodyParser = require("koa-bodyparser");
const cors = require("koa-cors");
const axios = require("axios");
const CryptoJS = require("crypto-js");

// 创建Koa应用实例
const app = new Koa();
const router = new Router();

// 配置中间件
app.use(bodyParser()); // 解析请求体
app.use(cors()); // 启用CORS，允许跨域请求

// 服务器端口
const PORT = process.env.PORT || 3000;

// 讯飞星火API配置 (请替换为你的真实凭证)
const API_CONFIG = {
    APP_ID: "YOUR_APP_ID",       // 你的 APPID
    API_KEY: "YOUR_API_KEY",     // 你的 APIKey
    API_SECRET: "YOUR_API_SECRET", // 你的 APISecret
    API_PASSWORD: "YOUR_API_PASSWORD", // 对话接口的 APIPassword
    IMAGE_API_URL: "https://spark-api.cn-huabei-1.xf-yun.com/v2.1/tti", // 图片生成接口
    CHAT_API_URL: "https://spark-api.cn-huabei-1.xf-yun.com/v3.1/chat",   // v3.1 非流式对话接口
};
```

**注意：** 请务必将 `API_CONFIG` 中的 `xxx` 替换为你自己应用的真实凭证。

**3. 图片生成 API 鉴权函数**
根据讯飞官方文档的签名生成规则，我们编写一个函数来生成图片 API 所需的鉴权 URL：

```javascript
/**
 * 生成图片API鉴权URL
 * @param {string} requestUrl - 原始请求URL
 * @param {string} method - 请求方法 (POST)
 * @param {string} apiKey - 应用的 APIKey
 * @param {string} apiSecret - 应用的 APISecret
 * @returns {string} - 带鉴权参数的URL
 */
function assembleAuthUrl(requestUrl, method = "POST", apiKey, apiSecret) {
    const urlObj = new URL(requestUrl);
    const host = urlObj.host;
    const path = urlObj.pathname;
    const date = new Date().toUTCString();
    const signatureOrigin = `host: ${host}\ndate: ${date}\n${method} ${path} HTTP/1.1`;
    const signatureSha = CryptoJS.HmacSHA256(signatureOrigin, apiSecret);
    const signature = CryptoJS.enc.Base64.stringify(signatureSha);
    const authorizationOrigin = `api_key="${apiKey}", algorithm="hmac-sha256", headers="host date request-line", signature="${signature}"`;
    const authorization = CryptoJS.enc.Base64.stringify(
        CryptoJS.enc.Utf8.parse(authorizationOrigin)
    );
    const params = new URLSearchParams();
    params.append("host", host);
    params.append("date", date);
    params.append("authorization", authorization);
    return `${requestUrl}?${params.toString()}`;
}
```

**4. 图片生成代理路由 (`/api/image-generation`)**
接下来，配置图片生成的代理路由。此路由接收前端的请求，附加上述生成的鉴权信息，然后转发给讯飞的图片生成 API。

```javascript
router.post("/api/image-generation", async (ctx) => {
    try {
        const { prompt, width, height, temperature } = ctx.request.body;

        if (!prompt) {
            ctx.status = 400;
            ctx.body = { success: false, message: "缺少必要参数: prompt" };
            return;
        }

        const { APP_ID, API_KEY, API_SECRET, IMAGE_API_URL } = API_CONFIG;
        const authUrl = assembleAuthUrl(IMAGE_API_URL, "POST", API_KEY, API_SECRET);

        const requestData = {
            header: {
                app_id: APP_ID,
                uid: `user_${Date.now()}`, // 用户标识，可自定义
            },
            parameter: {
                chat: {
                    domain: "general", // 图片场景，general 通用场景
                    width: width || 512,
                    height: height || 512,
                    temperature: temperature || 0.5, // 随机度，越大越随机
                    max_tokens: 4096, // 通常不需要这么大，但与文档保持一致
                },
            },
            payload: {
                message: {
                    text: [{ role: "user", content: prompt }],
                },
            },
        };

        const response = await axios.post(authUrl, requestData, {
            headers: { "Content-Type": "application/json" },
        });

        ctx.body = response.data;
    } catch (error) {
        console.error("图片生成API代理错误:", error.response ? error.response.data : error.message);
        ctx.status = error.response?.status || 500;
        ctx.body = {
            success: false,
            message: "图片生成API请求失败",
            error: error.response?.data || error.message || "服务器内部错误",
        };
    }
});
```

**5. 文本对话代理路由 (`/api/chat`)**
然后，我们配置文本对话的代理路由。这个路由将使用 `API_PASSWORD` 进行 Bearer Token 认证。

```javascript
router.post("/api/chat", async (ctx) => {
    try {
        const { message, history } = ctx.request.body; // history 用于支持多轮对话

        if (!message) {
            ctx.status = 400;
            ctx.body = { success: false, message: "缺少必要参数: message" };
            return;
        }

        const { API_PASSWORD, CHAT_API_URL } = API_CONFIG; // APP_ID 用于请求体

        // 构建符合讯飞星火非流式API文档的请求体
        const requestData = {
           max_tokens: 4096,
            top_k: 6,
            temperature: 1,
            messages: [
                {
                    role: "user",
                    content: message,
                },
                ...(history || []),
            ],
            model: "lite",
        };
    
        const response = await axios.post(CHAT_API_URL, requestData, {
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + API_PASSWORD, // 使用 APIPassword 作为 Bearer Token
            },
        });
        ctx.body = response.data;
        } catch (error) {
            console.error("对话API请求失败:", error.message);
            ctx.status = 500;
            ctx.body = {
                success: false,
                message: "对话API请求失败",
                error: error.message,
            };
        }
});
```

**6. 注册路由并启动服务器**
最后，在 `app.js` 中注册路由并启动 Koa 服务器：

```javascript
// 注册路由
app.use(router.routes()).use(router.allowedMethods());

// 添加一个简单的状态检查路由
router.get("/api/status", (ctx) => {
    ctx.body = { success: true, message: "讯飞星火API代理服务器运行中" };
});

// 启动服务器
app.listen(PORT, () => {
    console.log(`讯飞星火API代理服务器已启动，监听端口: ${PORT}`);
    console.log(`服务器状态检查: http://localhost:${PORT}/api/status`);
    console.log(`图片生成API代理: POST http://localhost:${PORT}/api/image-generation`);
    console.log(`对话API代理: POST http://localhost:${PORT}/api/chat`);
});
```

现在，你可以通过 `npm run dev` (如果安装了 nodemon) 或 `npm start` 来启动后端代理服务。

## 前端 API 服务封装

为了使前端代码更整洁，我们将 API 调用封装成服务模块。在 Vue 项目的 `src` 目录下创建一个 `services` 文件夹。

**1. 图片生成服务 (`ImageGenerationService.js`)**

```javascript
/**
 * 讯飞星火图片生成API服务
 * 通过Koa2代理服务器调用讯飞API，解决跨域问题。
 * API密钥等敏感信息已配置在后端服务器中。
 * 参考文档: https://www.xfyun.cn/doc/spark/ImageGeneration.html
 */
import axios from "axios";

const API_CONFIG = {
    PROXY_URL: "http://localhost:3000/api/image-generation", // 后端代理地址
};

/**
 * 通过代理服务器请求生成图片
 * @param {string} prompt - 图片描述
 * @param {number} [width=512] - 图片宽度
 * @param {number} [height=512] - 图片高度
 * @param {number} [temperature=0.5] - 随机度
 * @returns {Promise<string>} - 返回生成的图片Base64数据或URL
 */
async function generateImage(prompt, width = 512, height = 512, temperature = 0.5) {
    try {
        const requestData = { prompt, width, height, temperature };
        const response = await axios.post(API_CONFIG.PROXY_URL, requestData, {
            headers: { "Content-Type": "application/json" },
        });

        if (
            response.data &&
            response.data.payload &&
            response.data.payload.choices &&
            response.data.payload.choices.text &&
            response.data.payload.choices.text[0] &&
            response.data.payload.choices.text[0].content
        ) {
            const imageData = response.data.payload.choices.text[0].content;
            // 讯飞图片生成通常返回Base64编码的图片数据，有时可能不带 "data:image/png;base64," 前缀
            if (imageData.startsWith("data:image")) {
                return imageData;
            } else if (imageData.startsWith("http")) { // 虽然不常见，但以防万一返回的是URL
                return imageData;
            } else {
                // 如果是纯Base64，添加标准前缀
                return `data:image/png;base64,${imageData}`;
            }
        } else {
            console.error("图片API响应格式不符合预期:", response.data);
            throw new Error(response.data.message || "图片API响应格式不符合预期");
        }
    } catch (error) {
        console.error("图片生成失败:", error.response ? error.response.data : error);
        throw error.response ? new Error(error.response.data.message || '图片生成服务调用失败') : error;
    }
}

export default {
    generateImage,
};
```

**2. 文本对话服务 (`ChatService.js`)**

```javascript
/**
 * 讯飞星火Lite对话API服务
 * 通过Koa2代理服务器调用讯飞API，解决跨域问题。
 * API密钥等敏感信息已配置在后端服务器中。
 * 参考文档: https://www.xfyun.cn/doc/spark/HTTP%E8%B0%83%E7%94%A8%E6%96%87%E6%A1%A3.html (非流式)
 */
import axios from "axios";

const API_CONFIG = {
    PROXY_URL: "http://localhost:3000/api/chat", // 后端代理地址
};

/**
 * 通过代理服务器发送对话请求
 * @param {string} message - 用户消息内容
 * @param {Array<{role: string, content: string}>} [history=[]] - 历史对话记录
 * @returns {Promise<string>} - 返回AI的回复文本
 */
async function sendMessage(message, history = []) {
    try {
        // 构建请求体 - 只发送必要的对话参数
        const requestData = {
            message,
            history,
        };

        // 发送请求到代理服务器
        const response = await axios.post(API_CONFIG.PROXY_URL, requestData, {
            headers: {
                "Content-Type": "application/json",
            },
        });

        // 处理响应
        if (response.data.choices[0].message.content) {
            // 从响应中提取AI回复
            return response.data.choices[0].message.content;
        } else {
            console.error("API响应格式:", response.data);
            throw new Error("API响应格式不符合预期");
        }
    } catch (error) {
        console.error("对话请求失败:", error);
        throw error;
    }
}
export default {
    sendMessage,
};
```

## Vue 构建 UI 界面

接下来，我们使用 Vue2 构建一个简单的用户界面，允许用户进行文本对话或生成图片。我们将创建一个主组件 `App.vue`。

**核心思路：**

  * **模式切换：** 顶部提供按钮，用于在“文本对话”和“图片生成”模式间切换。
  * **消息展示：** 将用户输入和 AI 回复（包括生成的图片）都存储在一个 `messages` 数组中，并统一渲染到聊天窗口。
  * **上下文保持：** 对于文本对话，维护一个 `chatHistory` 数组，用于向 API 传递上下文信息，实现多轮对话。

**1. 数据初始化 (`data`)**
在 `App.vue` 的 `<script>` 部分，我们首先定义组件的 `data`：

```javascript
// <script>
// ... (imports)
export default {
    name: "App",
    data() {
        return {
            userInput: "", // 用户输入的内容
            messages: [    // 对话/图片消息列表
                {
                    role: "assistant", // 角色：assistant (AI) 或 user (用户)
                    content: "您好！我是星火AI助手，可以进行文本对话或生成图片。请选择您需要的模式。",
                },
            ],
            loading: false, // 是否正在加载 (API请求中)
            imageSize: "512x512", // 默认图片尺寸
            mode: "chat", // 当前模式: 'chat' (对话) 或 'image' (图片生成)
            chatHistory: [], // 用于API的对话历史记录 (仅文本对话模式)
        };
    },
    // ... (methods, mounted, etc.)
}
// </script>
```

初始状态下，`mode` 为对话模式 (`'chat'`)，`loading` 为 `false` (未加载)，并有一条欢迎消息。

**2. UI 模板 (`<template>`)**
下面是 `App.vue` 的模板部分，构建了聊天界面的基本布局：

```vue
<template>
    <div id="app">
        <div class="chat-container">
            <div class="chat-header">
                <h1>
                    {{ mode === "chat" ? "星火AI对话" : "星火AI图片生成" }}
                </h1>
                <div class="mode-toggle">
                    <button
                        @click="switchMode('chat')"
                        :class="['mode-btn', mode === 'chat' ? 'active' : '']"
                        title="文本对话模式"
                    >
                        <i class="mode-icon chat-icon">💬</i>
                    </button>
                    <button
                        @click="switchMode('image')"
                        :class="['mode-btn', mode === 'image' ? 'active' : '']"
                        title="图片生成模式"
                    >
                        <i class="mode-icon image-icon">🖼️</i>
                    </button>
                </div>
            </div>

            <div class="chat-messages" ref="chatMessages">
                <div
                    v-for="(message, index) in messages"
                    :key="index"
                    :class="['message', message.role]"
                >
                    <div class="message-content" v-if="message.content" v-html="formatMessageContent(message.content)"></div>
                    <div class="message-image" v-if="message.imageUrl">
                        <img :src="message.imageUrl" alt="生成的图片" />
                    </div>
                    <div class="message-error" v-if="message.error">
                        <p><strong>错误：</strong>{{ message.error }}</p>
                    </div>
                </div>
            </div>

            <div class="image-options" v-if="mode === 'image'">
                <div class="option-group">
                    <label for="imageSizeSelect">图片尺寸:</label>
                    <select id="imageSizeSelect" v-model="imageSize">
                        <option value="512x512">512 x 512</option>
                        <option value="768x768">768 x 768</option>
                        <option value="1024x1024">1024 x 1024</option>
                         <option value="1024x768">1024 x 768 (风景)</option>
                        <option value="768x1024">768 x 1024 (人像)</option>
                    </select>
                </div>
            </div>

            <div class="chat-input">
                <input
                    type="text"
                    v-model="userInput"
                    @keyup.enter="handleSubmit"
                    :placeholder="
                        mode === 'chat'
                            ? '请输入您的问题...'
                            : '请描述您想要生成的图片...'
                    "
                    :disabled="loading"
                    ref="mainInput"
                />
                <button
                    class="submit-btn"
                    @click="handleSubmit"
                    :disabled="loading || !userInput.trim()"
                >
                    {{
                        loading
                            ? "处理中..."
                            : mode === "chat"
                            ? "发送"
                            : "生成图片"
                    }}
                </button>
            </div>
        </div>
    </div>
</template>
```

**3. 核心逻辑 (`<script>`)**
包含了模式切换、消息发送、图片生成等核心方法。

```javascript
// App.vue
import ImageGenerationService from "./services/ImageGenerationService";
import ChatService from "./services/ChatService";

export default {
    name: "App",
    data() {
        return {
            userInput: "",
            messages: [
                {
                    role: "assistant",
                    content: "您好！我是星火AI助手，可以进行文本对话或生成图片。请选择您需要的模式。",
                },
            ],
            loading: false,
            imageSize: "512x512", // 默认图片尺寸
            mode: "chat", // 默认为对话模式
            chatHistory: [], // 用于API的对话历史记录
        };
    },
    methods: {
        formatMessageContent(content) {
            // 将换行符 \n 替换为 <br> 以便在HTML中正确显示换行
            return content.replace(/\n/g, '<br>');
        },
        // 切换模式（对话/图片生成）
        switchMode(newMode) {
            if (this.mode !== newMode && !this.loading) {
                this.mode = newMode;
                this.userInput = ""; // 清空输入框
                this.messages.push({
                    role: "assistant",
                    content: newMode === "chat"
                            ? "已切换到文本对话模式。您可以向我提问任何问题。"
                            : "已切换到图片生成模式。请描述您想要生成的图片。",
                });
                if (newMode === 'chat') {
                    // 如果切换到聊天模式，可以考虑是否清空 chatHistory，或根据产品逻辑决定
                    // this.chatHistory = [];
                }
                this.$nextTick(() => this.$refs.mainInput.focus());
                this.scrollToBottom();
            }
        },

        // 处理用户输入提交
        handleSubmit() {
            if (!this.userInput.trim() || this.loading) return;

            if (this.mode === "chat") {
                this.sendChatMessage();
            } else {
                this.generateImage();
            }
        },

        // 发送对话消息
        async sendChatMessage() {
            const userMessageContent = this.userInput;
            this.messages.push({ role: "user", content: userMessageContent });
            this.chatHistory.push({ role: "user", content: userMessageContent }); // 更新API对话历史

            this.userInput = "";
            this.loading = true;
            this.scrollToBottom(); // 用户消息发出后滚动

            const thinkingMessageIndex = this.messages.length; // 记录思考消息的索引
            this.messages.push({ role: "assistant", content: "思考中..." });
            this.scrollToBottom(); // 思考消息发出后滚动

            try {
                // 注意：传递给API的history不应包含当前正在处理的用户消息，而是它之前的记录
                // 但讯飞的文档似乎倾向于将当前用户消息也加入到 messages 列表中
                // 为保险起见，我们传递包含当前用户问题的 history
                const currentHistoryForAPI = [...this.chatHistory];

                const response = await ChatService.sendMessage(userMessageContent, currentHistoryForAPI.slice(0, -1)); // 传递最近一次用户输入之前的历史

                this.messages.splice(thinkingMessageIndex, 1, { role: "assistant", content: response }); // 替换思考消息
                this.chatHistory.push({ role: "assistant", content: response }); // 更新API对话历史

            } catch (error) {
                console.error("对话请求出错:", error);
                this.messages.splice(thinkingMessageIndex, 1, {
                    role: "assistant",
                    content: `抱歉，对话过程中发生错误: ${error.message}`,
                    error: error.message,
                });
            } finally {
                this.loading = false;
                this.$nextTick(() => this.$refs.mainInput.focus());
                this.scrollToBottom();
            }
        },

        // 生成图片
        async generateImage() {
            const prompt = this.userInput;
            this.messages.push({ role: "user", content: `图片描述：${prompt}` });

            this.userInput = "";
            this.loading = true;
            this.scrollToBottom();

            const generatingMessageIndex = this.messages.length;
            this.messages.push({ role: "assistant", content: "正在生成您描述的图片，请稍候..." });
            this.scrollToBottom();

            try {
                const [widthStr, heightStr] = this.imageSize.split("x");
                const width = parseInt(widthStr, 10);
                const height = parseInt(heightStr, 10);

                const imageUrl = await ImageGenerationService.generateImage(prompt, width, height, 0.5);

                this.messages.splice(generatingMessageIndex, 1, {
                    role: "assistant",
                    content: `已根据您的描述"${prompt}"生成图片：`,
                    imageUrl: imageUrl,
                });

            } catch (error) {
                console.error("图片生成出错:", error);
                 this.messages.splice(generatingMessageIndex, 1, {
                    role: "assistant",
                    content: `抱歉，图片生成过程中发生错误: ${error.message}`,
                    error: error.message,
                });
            } finally {
                this.loading = false;
                this.$nextTick(() => this.$refs.mainInput.focus());
                this.scrollToBottom();
            }
        },

        // 滚动到最新消息
        scrollToBottom() {
            this.$nextTick(() => {
                const chatMessagesEl = this.$refs.chatMessages;
                if (chatMessagesEl) {
                    chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
                }
            });
        },
    },
    mounted() {
        this.$nextTick(() => {
            if (this.$refs.mainInput) {
                this.$refs.mainInput.focus();
            }
        });
    },
};
</script>
```

**4. 样式 (`<style>`)**
为组件添加一些美化样式：

```css
/* App.vue */
<style>
#app {
    font-family: Avenir, Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    color: #2c3e50;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #f0f2f5; /* 更柔和的背景色 */
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

.chat-container {
    width: 90%;
    max-width: 800px; /* 限制最大宽度 */
    height: 90vh; /* 调整高度 */
    max-height: 700px; /* 增加最大高度限制 */
    display: flex;
    flex-direction: column;
    border-radius: 12px; /* 更圆润的边角 */
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1); /* 更明显的阴影 */
    background-color: white;
    overflow: hidden; /* 确保子元素不会溢出圆角 */
}

.chat-header {
    padding: 16px 24px; /* 调整内边距 */
    background-color: #1890ff; /* 主题色，例如 Ant Design 蓝 */
    color: white;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #e8e8e8; /* 底部边框 */
}

.chat-header h1 {
    margin: 0;
    font-size: 1.4rem; /* 调整标题大小 */
    font-weight: 500;
}

.mode-toggle {
    display: flex;
    gap: 12px; /* 按钮间距 */
}

.mode-btn {
    background-color: rgba(255, 255, 255, 0.15);
    border: 1px solid rgba(255, 255, 255, 0.3); /* 添加边框 */
    border-radius: 8px; /* 圆角按钮 */
    width: 40px; /* 调整大小 */
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    transition: all 0.3s ease;
    color: white; /* 图标颜色 */
}

.mode-btn:hover {
    background-color: rgba(255, 255, 255, 0.3);
}

.mode-btn.active {
    background-color: rgba(255, 255, 255, 0.4);
    box-shadow: 0 0 0 2px white, 0 0 8px rgba(255, 255, 255, 0.5); /* 激活状态更明显 */
}

.mode-icon {
    font-size: 20px; /* 图标大小 */
    font-style: normal;
}

.chat-messages {
    flex: 1;
    padding: 20px 24px; /* 内边距 */
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 18px; /* 消息间距 */
    background-color: #f9f9f9; /* 消息区域背景色 */
}

.message {
    max-width: 75%; /* 消息最大宽度 */
    padding: 12px 18px; /* 消息内边距 */
    border-radius: 18px; /* 消息气泡圆角 */
    word-break: break-word;
    line-height: 1.6;
    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.message.user {
    align-self: flex-end;
    background-color: #1890ff; /* 用户消息颜色 */
    color: white;
    border-bottom-right-radius: 6px; /* 调整特定角，使其更像聊天气泡 */
}

.message.assistant {
    align-self: flex-start;
    background-color: #e9e9eb; /* AI消息背景色 */
    color: #333;
    border-bottom-left-radius: 6px;
}
.message-error {
    color: #ff4d4f; /* 错误信息颜色 */
    background-color: #fff1f0;
    border: 1px solid #ffccc7;
    padding: 8px 12px;
    border-radius: 4px;
    margin-top: 5px;
}

.message-content {
    white-space: pre-wrap; /* 保留换行符和空格 */
}

.message-image {
    margin-top: 8px; /* 图片与文本间距 */
    border-radius: 10px; /* 图片圆角 */
    overflow: hidden;
    max-width: 100%;
    /* box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08); */
}

.message-image img {
    max-width: 100%; /* 限制图片最大宽度 */
    max-height: 300px; /* 限制图片最大高度 */
    height: auto;
    display: block;
    border-radius: 10px; /* 确保图片本身也有圆角 */
}

.image-options {
    padding: 12px 24px; /* 内边距 */
    background-color: #ffffff; /* 选项区域背景 */
    border-top: 1px solid #e8e8e8; /* 顶部边框 */
    display: flex;
    align-items: center; /* 垂直居中 */
}

.option-group {
    display: flex;
    align-items: center;
}

.option-group label {
    margin-right: 10px; /* 标签与选择框间距 */
    font-size: 0.9rem;
    color: #555;
}

.option-group select {
    padding: 8px 12px; /* 选择框内边距 */
    border: 1px solid #d9d9d9; /* 边框颜色 */
    border-radius: 6px; /* 圆角 */
    background-color: white;
    font-size: 0.9rem;
    outline: none;
    transition: border-color 0.3s;
}
.option-group select:hover {
    border-color: #1890ff;
}


.chat-input {
    display: flex;
    padding: 15px 24px; /* 内边距 */
    border-top: 1px solid #e8e8e8; /* 顶部边框 */
    background-color: #ffffff; /* 输入区域背景 */
}

.chat-input input {
    flex: 1;
    padding: 10px 15px; /* 输入框内边距 */
    border: 1px solid #d9d9d9;
    border-radius: 20px; /* 圆角输入框 */
    outline: none;
    font-size: 1rem;
    transition: border-color 0.3s, box-shadow 0.3s;
}
.chat-input input:focus {
    border-color: #1890ff;
    box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
}

.chat-input .submit-btn {
    margin-left: 12px; /* 按钮与输入框间距 */
    padding: 10px 20px;
    background-color: #1890ff;
    color: white;
    border: none;
    border-radius: 20px; /* 圆角按钮 */
    cursor: pointer;
    font-size: 1rem;
    transition: background-color 0.3s, opacity 0.3s;
    display: flex;
    align-items: center;
    justify-content: center;
}

.chat-input .submit-btn:hover {
    background-color: #40a9ff; /* 悬停颜色 */
}

.chat-input .submit-btn:disabled {
    background-color: #b3d1f0; /* 禁用颜色 */
    opacity: 0.7;
    cursor: not-allowed;
}

/* 响应式调整 */
@media (max-width: 768px) {
    .chat-container {
        width: 100%;
        height: 100vh;
        max-height: none;
        border-radius: 0;
    }

    .message {
        max-width: 85%;
    }

    .image-options {
        flex-direction: column;
        align-items: flex-start; /* 左对齐 */
        gap: 10px;
    }
    .chat-header h1 {
        font-size: 1.2rem;
    }
    .mode-btn {
        width: 36px;
        height: 36px;
    }
    .mode-icon {
        font-size: 18px;
    }
}
</style>
```

将以上 `<template>`, `<script>` 和 `<style>` 部分整合到一个 `App.vue` 文件中，并在你的 Vue 项目中正确引入和使用它（通常是替换 `main.js` 中默认的 `App.vue`）。确保你的 Vue 项目已经安装了 `axios` (`npm install axios`)。

## 总结

通过以上步骤，我们成功地在 Vue2 项目中集成了讯飞星火大模型的文本对话和图片生成功能。整个过程涉及到了讯飞平台的注册配置、API 的理解、后端 Koa2 代理的搭建，以及前端 Vue 页面的构建和 API 调用。虽然讯飞的 API 文档在某些细节上（特别是 Lite 版的非流式对话接口参数结构）可能需要仔细甄别和测试，但总体而言，其免费的 Lite 版为开发者提供了一个很好的 AI 功能体验入口。
