import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";

const initialState = {
  chatrooms: [],
  currentChatroom: null,
  messages: {},
  isTyping: false,
  searchQuery: "",
};

const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    setChatrooms: (state, action) => {
      state.chatrooms = action.payload;
    },
    addChatroom: (state, action) => {
      const newChatroom = {
        id: uuidv4(),
        title: action.payload.title,
        createdAt: new Date().toISOString(),
        lastMessage: "",
        lastMessageAt: new Date().toISOString(),
      };
      state.chatrooms.unshift(newChatroom);
    },
    deleteChatroom: (state, action) => {
      state.chatrooms = state.chatrooms.filter(
        (room) => room.id !== action.payload
      );
      delete state.messages[action.payload];
      if (state.currentChatroom?.id === action.payload) {
        state.currentChatroom = null;
      }
    },
    setCurrentChatroom: (state, action) => {
      state.currentChatroom = action.payload;
    },
    addMessage: (state, action) => {
      const { chatroomId, message } = action.payload;
      if (!state.messages[chatroomId]) {
        state.messages[chatroomId] = [];
      }
      state.messages[chatroomId].push({
        ...message,
        id: uuidv4(),
        timestamp: new Date().toISOString(),
      });

      // Update chatroom last message
      const chatroom = state.chatrooms.find((room) => room.id === chatroomId);
      if (chatroom) {
        chatroom.lastMessage = message.content;
        chatroom.lastMessageAt = new Date().toISOString();
      }
    },
    setTyping: (state, action) => {
      state.isTyping = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    loadMoreMessages: (state, action) => {
      const { chatroomId, messages } = action.payload;
      if (state.messages[chatroomId]) {
        state.messages[chatroomId] = [
          ...messages,
          ...state.messages[chatroomId],
        ];
      } else {
        state.messages[chatroomId] = messages;
      }
    },
  },
});

export const {
  setChatrooms,
  addChatroom,
  deleteChatroom,
  setCurrentChatroom,
  addMessage,
  setTyping,
  setSearchQuery,
  loadMoreMessages,
} = chatSlice.actions;

export default chatSlice.reducer;
