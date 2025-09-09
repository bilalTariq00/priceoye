import { defineComponent, ref } from 'vue'
import '@/styles/components/product-cards.scss'

export default defineComponent({
  name: 'ProductCards',
  setup() {
    const products = ref([
      {
        id: 1,
        name: 'M10 TWS Wireless Bluetooth Earbuds - Black',
        price: 'Rs 749',
        image: 'https://images.priceoye.pk/yolo-boost-bluetooth-speaker-pakistan-priceoye-v7n9e-270x270.webp'
      },
      {
        id: 2,
        name: 'M10 TWS Wireless Bluetooth Earbuds - White',
        price: 'Rs 799',
        image: 'https://images.priceoye.pk/ldnio-q408-100w-4-port-gan-charger-pakistan-priceoye-mlwje-270x270.webp'
      },
      {
        id: 3,
        name: 'M10 TWS Wireless Bluetooth Earbuds - Blue',
        price: 'Rs 849',
        image: 'https://images.priceoye.pk/t24-champion-edition-7-straps-smart-watch-pakistan-priceoye-9l8d2-270x270.webp'
      },
      {
        id: 4,
        name: 'M10 TWS Wireless Bluetooth Earbuds - Red',
        price: 'Rs 899',
        image: 'https://images.priceoye.pk/vgr-v-949-led-digital-display-multifunctional-hair-clipper-pakistan-priceoye-atn2h-270x270.webp'
      }
    ])

    return {
      products
    }
  },
  render() {
    return (
      <div class="product-cards-item" id="similar-products">
        <h2 class="product-cards__title">Products That Go Together</h2>
        <div class="product-cards">
          
          <div class="product-cards__grid">
            {this.products.map(product => (
              <div key={product.id} class="product-card">
                <div class="product-card__image">
                  <img src={product.image} alt={product.name} />
                </div>
                <div class="product-card__content">
                  <h3 class="product-card__name">{product.name}</h3>
                  <div class="product-card__price">{product.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }
})