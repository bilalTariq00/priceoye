import { defineComponent, ref } from 'vue'
import '@/styles/components/service-badges.scss'

export default defineComponent({
  name: 'ServiceBadges',
  setup() {
    const serviceBadges = ref([
      {
        id: 1,
        title: 'No Warranty',
        subtitle: 'Brand Warranty',
        icon: 'https://static.priceoye.pk/icons/warranty-feature.svg',
        description: 'BRAND WARRANTY'
      },
      {
        id: 2,
        title: 'Easy Returns',
        subtitle: 'Free of Charge',
        icon: 'https://static.priceoye.pk/icons/easy-feature.svg',
        description: 'Easy Returns'
      },
      {
        id: 3,
        title: 'Packaging Video',
        subtitle: 'See Your Product',
        icon: 'https://static.priceoye.pk/icons/video-shooting-camera.svg',
        description: 'Packaging Video'
      },
      {
        id: 4,
        title: 'Fast Delivery',
        subtitle: 'All Over Pakistan',
        icon: 'https://static.priceoye.pk/icons/shipping-feature.svg',
        description: 'Fast Delivery'
      }
    ])

    return {
      serviceBadges
    }
  },
  render() {
    return (
      <div class="service-badges">
        <div class="service-badges__grid">
          {this.serviceBadges.map(badge => (
            <div key={badge.id} class="service-badge">
              <div class="service-badge__icon">
                <img 
                  src={badge.icon} 
                  alt={badge.title}
                  class="service-badge__icon-img"
                />
              </div>
              <div class="service-badge__content">
                <h3 class="service-badge__title">{badge.title}</h3>
                <p class="service-badge__subtitle">{badge.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }
})