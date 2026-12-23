const PROXY_URL = 'http://localhost:3000/chat';

function requestPromise(options) {
  return new Promise((resolve, reject) => {
    wx.request({
      ...options,
      success(res) {
        resolve(res);
      },
      fail(err) {
        reject(err);
      }
    });
  });
}

async function chatWithKimi(messages) {
  try {
    const res = await requestPromise({
      url: PROXY_URL,
      method: 'POST',
      header: {
        'Content-Type': 'application/json'
      },
      data: {
        model: 'moonshot-v1-32k',
        messages: messages,
        temperature: 0.7
      }
    });

    if (res.statusCode === 200 && res.data.choices && res.data.choices.length > 0) {
      return res.data.choices[0].message.content;
    } else {
      console.error('接口返回错误数据:', res.data);
      return '❌ 出错了';
    }
  } catch (error) {
    console.error('请求异常:', error);
    return '⚠️ 网络错误';
  }
}

module.exports = { chatWithKimi };
