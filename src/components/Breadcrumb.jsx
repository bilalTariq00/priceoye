import { defineComponent, ref } from 'vue'
import '@/styles/components/breadcrumb.scss'

export default defineComponent({
  name: 'Breadcrumb',
  setup() {
    const breadcrumbItems = ref([
      { name: 'Wireless Earbuds', path: '/wireless-earbuds' },
      { name: 'Assorted', path: '/wireless-earbuds/assorted' },
      { name: 'M10 TWS Wireless Bluetooth Earbuds', path: '/m10-tws-wireless-bluetooth-earbuds' }
    ])

    const productTitle = ref('Buy M10 TWS Wireless Bluetooth Earbuds Price in Pakistan')

    return {
      breadcrumbItems,
      productTitle
    }
  },
  render() {
    return (
      <div class="breadcrumb">
        <div class="container">
          <nav class="breadcrumb__nav">
            {this.breadcrumbItems.map((item, index) => (
              <div key={index} class="breadcrumb__item">
                {index > 0 && <span class="breadcrumb__separator">></span>}
                <a href={item.path} class="breadcrumb__link">
                  {item.name}
                </a>
              </div>
            ))}
          </nav>
          <h1 class="breadcrumb__title">{this.productTitle}</h1>
        </div>
      </div>
    )
  }
})
