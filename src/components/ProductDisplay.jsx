import { defineComponent, ref, computed } from 'vue'
import '@/styles/components/product-display.scss'

export default defineComponent({
  name: 'ProductDisplay',
  setup() {
    const currentImageIndex = ref(0)
    const selectedColor = ref('Black')
    const giftWrap = ref(false)

    const product = ref({
      name: 'M10 TWS Wireless Bluetooth Earbuds',
      rating: 4.7,
      reviews: 2609,
      currentPrice: 749,
      originalPrice: 2499,
      discount: 70,
      inStock: true,
      colors: ['Black'],
      giftWrapCost: 199
    })

    const productImages = ref([
      'https://images.priceoye.pk/m10-tws-wireless-bluetooth-earbuds-pakistan-priceoye-8xul6-500x500.webp',
      'https://images.priceoye.pk/m10-tws-wireless-bluetooth-earbuds-pakistan-priceoye-6b80w-500x500.webp',
      'https://images.priceoye.pk/m10-tws-wireless-bluetooth-earbuds-pakistan-priceoye-sfzlp-500x500.webp',
      'https://images.priceoye.pk/m10-tws-wireless-bluetooth-earbuds-pakistan-priceoye-dzgvu-500x500.webp',
      'https://images.priceoye.pk/m10-tws-wireless-bluetooth-earbuds-pakistan-priceoye-l9yxw-500x500.webp',
      'https://images.priceoye.pk/m10-tws-wireless-bluetooth-earbuds-pakistan-priceoye-8xul6-500x500.webp'
    ])

    const setCurrentImage = (index) => {
      currentImageIndex.value = index
    }

    const addToCart = () => {
      console.log('Added to cart')
    }

    const compareProduct = () => {
      console.log('Compare product')
    }

    const savings = computed(() => {
      return product.value.originalPrice - product.value.currentPrice
    })

    return {
      product,
      productImages,
      currentImageIndex,
      selectedColor,
      giftWrap,
      setCurrentImage,
      addToCart,
      compareProduct,
      savings
    }
  },
  render() {
    return (
      <div class="product-display">
        <div class="product-display__gallery">
          <div class="product-display__main-image">
            <img 
              src={this.productImages[this.currentImageIndex]} 
              alt={this.product.name}
              class="main-image"
            />
            <div class="sale-badge">
              <img 
                src="https://images.priceoye.pk/badges/priceoye-sale-20250909-zzbyo.png" 
                alt="Priceoye Sale Badge"
                class="sale-badge-image"
              />
            </div>
            <div class="image-counter">{this.currentImageIndex + 1}/{this.productImages.length}</div>
          </div>
          
          <div class="product-display__thumbnails">
            {this.productImages.map((image, index) => (
              <div 
                key={index}
                class={`thumbnail ${index === this.currentImageIndex ? 'thumbnail--active' : ''}`}
                onClick={() => this.setCurrentImage(index)}
              >
                <img src={image} alt={`${this.product.name} ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>

        <div class="product-display__details">
          <h2 class="product-name">{this.product.name}</h2>
          
          <div class="product-rating">
            <div class="stars">
              {[...Array(5)].map((_, index) => (
                <span 
                  key={index}
                  class={`star ${index < Math.floor(this.product.rating) ? 'star--filled' : ''}`}
                >
                  ★
                </span>
              ))}
            </div>
            <span class="rating-text">{this.product.rating} | {this.product.reviews} Reviews</span>
          </div>

          <div class="product-pricing">
            <div class="price-section">
              <span class="price-label">Priceoye Price</span>
              <div class="price-container">
                <span class="current-price">Rs {this.product.currentPrice}</span>
                <div class="price-container-discount">
                <span class="original-price">Rs {this.product.originalPrice}</span>
                <span class="discount-badge">{this.product.discount}% OFF</span>
                </div>
              </div>
            </div>
            <div class="availability">
              <span class="availability-label">Availability</span>
              <span class="availability-status">In Stock</span>
            </div>
          </div>

          <div class="product-options">
            <div class="color-selection">
              <span class="option-label">Colors</span>
              <div class="color-options">
                {this.product.colors.map(color => (
                  <div 
                    key={color}
                    class={`color-option ${color === this.selectedColor ? 'color-option--selected' : ''}`}
                    onClick={() => this.selectedColor = color}
                  >
                    <div class="color-preview"></div>
                    <span class="color-name">{color}</span>
                  </div>
                ))}
              </div>
            </div>

            <div class="gift-wrap-option">
              <label class="gift-wrap-checkbox">
                <input 
                  type="checkbox" 
                  vModel={this.giftWrap}
                />
                <span class="checkmark"></span>
                <div class="gift-wrap-content">
                  <span class="gift-wrap-text">Add Gift Wrap</span>
                  <span class="gift-wrap-cost">Cost: Rs {this.product.giftWrapCost}</span>
                  <span class="gift-wrap-description">Make it Memorable - Add Gift Wrapping!</span>
                </div>
              </label>
              <div class="gift-wrap-image">
                <img 
                  src="https://priceoye.pk/assets/images/product-detail/gift_wrap.webp" 
                  alt="Gift Wrap Preview"
                  class="gift-wrap-preview"
                />
              </div>
            </div>
          </div>

          <div class="product-actions">
            <button class="btn btn--orange add-to-cart" onClick={this.addToCart}>
              Add to Cart
            </button>
            <button class="btn btn--primary compare" onClick={this.compareProduct}>
              Compare
            </button>
          </div>
        </div>
      </div>
    )
  }
})
