import { createApp } from 'vue'
import App from './App.vue'
// Element Plus（台账筛选栏的下拉/复选框）+ 深色主题，与全局深色科技风一致
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
import './styles.css'
import './components.css'
import './widgets.css'
import './contractams.css'

// Element Plus dark 主题靠 html.dark 生效（项目本身即深色界面）
document.documentElement.classList.add('dark')

createApp(App).use(ElementPlus).mount('#app')
