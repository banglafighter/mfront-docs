import DefaultTheme from 'vitepress/theme'
import { h, ref, onMounted } from 'vue'
import { withBase } from 'vitepress'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({app}) {
    app.component('VersionList', {
      setup() {
        const editions=ref([])
        onMounted(async()=>{
          try {
            const response=await fetch(withBase('/../versions.json'))
            if(response.ok) editions.value=await response.json()
          } catch {}
        })
        return ()=>editions.value.length ? h('ul',editions.value.map(v=>h('li',h('a',{href:withBase('/../'+v+'/')},v)))) : h('p','Local preview · See the deployed site for available versions.')
      }
    })
  }
}
