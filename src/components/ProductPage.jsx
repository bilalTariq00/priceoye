import { defineComponent } from 'vue'
import Breadcrumb from './Breadcrumb.jsx'
import ProductDisplay from './ProductDisplay.jsx'
import ProductCards from './ProductCards.jsx'
import ServiceBadges from './ServiceBadges.jsx'
import NavigationTabs from './NavigationTabs.jsx'
import Specifications from './Specifications.jsx'
import Highlights from './Highlights.jsx'
import '@/styles/components/product-page.scss'

export default defineComponent({
  name: 'ProductPage',
  components: {
    Breadcrumb,
    ProductDisplay,
    ProductCards,
    ServiceBadges,
    NavigationTabs,
    Specifications,
    Highlights
  },
  render() {
    return (
      <div class="product-page">
        <div class="container">
          <Breadcrumb />
          <ProductDisplay />
          <ProductCards />
          <ServiceBadges />
          <NavigationTabs />
          <Specifications />
          <Highlights />
        </div>
      </div>
    )
  }
})