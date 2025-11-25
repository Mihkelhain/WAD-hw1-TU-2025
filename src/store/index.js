import { createStore } from 'vuex'

export default createStore({
  state: {
    posts: [] 
  },
  mutations: {
    setPosts(state, posts) {
      state.posts = posts
    },
    incrementLikes(state, postId) {
      const post = state.posts.find(p => p.id === postId)
      if (post) post.likes++
    },
    resetLikes(state) {
      state.posts.forEach(post => post.likes = 0)
    }
  },
  actions: {
    async loadPosts({ commit }) {
      try {
        const response = await fetch('posts.json')
        const posts = await response.json()
        commit('setPosts', posts)
      } catch (error) {
        console.error('Postituste laadimine ebaõnnestus:', error)
      }
    },
    incrementLikes({ commit }, postId) {
      commit('incrementLikes', postId)
    },
    resetLikes({ commit }) {
      commit('resetLikes')
    }
  },
  getters: {
    allPosts: state => state.posts,
    getPostById: (state) => (id) => {
      return state.posts.find(post => post.id === id)
    }
  }
})
