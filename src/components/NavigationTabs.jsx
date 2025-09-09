import { defineComponent, ref } from 'vue'
import '@/styles/components/navigation-tabs.scss'

export default defineComponent({
  name: 'NavigationTabs',
  setup() {
    const activeTab = ref('similar-products')
    
    const tabs = ref([
      { id: 'similar-products', label: 'Similar Products', available: true },
      { id: 'highlights', label: 'Highlights', available: true },
      { id: 'specifications', label: 'Specifications', available: true },
      { id: 'whats-in-box', label: "What's in the Box", available: false },
      { id: 'connect-accessories', label: 'Connect Your Accessories', available: false },
      { id: 'reviews', label: 'Reviews', available: false },
      { id: 'faqs', label: 'FAQs', available: false }
    ])

    const setActiveTab = (tabId) => {
      activeTab.value = tabId
    }

    const scrollToComponent = (tabId) => {
      const element = document.getElementById(tabId)
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
        setActiveTab(tabId)
      }
    }

    return {
      activeTab,
      tabs,
      setActiveTab,
      scrollToComponent
    }
  },
  render() {
    return (
      <div class="navigation-tabs">
        <div class="container">
          <div class="navigation-tabs__list">
            {this.tabs.map(tab => (
              <button
                key={tab.id}
                class={`navigation-tabs__tab ${this.activeTab === tab.id ? 'navigation-tabs__tab--active' : ''} ${!tab.available ? 'navigation-tabs__tab--disabled' : ''}`}
                onClick={() => tab.available ? this.scrollToComponent(tab.id) : null}
                disabled={!tab.available}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }
})
