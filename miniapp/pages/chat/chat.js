const { chatWithKimi } = require('../../utils/api')

Page({
  data: {
    inputText: '',
    messages: [],
    historyList: []
  },

  onLoad() {
    this.loadHistory();
  },

  onInput(e) {
    this.setData({ inputText: e.detail.value });
  },

  async sendMessage() {
    const question = this.data.inputText.trim();
    if (!question) return;

    const newMessages = [...this.data.messages, { role: 'user', content: question }];
    this.setData({ messages: newMessages, inputText: '' });

    // 请求 AI 回复
    const reply = await chatWithKimi(newMessages);

    if (reply) {
      const updatedMessages = [...newMessages, { role: 'assistant', content: reply }];
      this.setData({ messages: updatedMessages });
      this.saveToHistory(updatedMessages);
    }
  },

  newSession() {
    this.setData({ messages: [] });
  },

  viewHistory() {
    const historyList = wx.getStorageSync('chatHistory') || [];
    if (historyList.length === 0) {
      wx.showToast({
        title: '暂无历史记录',
        icon: 'none'
      });
      return;
    }

    const itemList = historyList.map((session, index) => `会话 ${index + 1}`);
    wx.showActionSheet({
      itemList,
      success: (res) => {
        const selected = historyList[res.tapIndex];
        this.setData({ messages: selected });
      }
    });
  },

  saveToHistory(newSession) {
    let historyList = wx.getStorageSync('chatHistory') || [];
    if (newSession.length > 0) {
      historyList.unshift(newSession); // 添加到前面
      if (historyList.length > 10) {
        historyList = historyList.slice(0, 10); // 最多保存 10 条历史
      }
      wx.setStorageSync('chatHistory', historyList);
    }
  },

  loadHistory() {
    const historyList = wx.getStorageSync('chatHistory') || [];
    this.setData({ historyList });
  }
});
