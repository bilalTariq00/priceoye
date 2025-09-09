import { defineComponent, ref } from 'vue'
import '@/styles/components/specifications.scss'

export default defineComponent({
  name: 'Specifications',
  setup() {
    const specBadges = ref([
      {
        id: 1,
        value: '50mAh',
        label: 'Battery Capacity for buds',
        icon: 'https://static.priceoye.pk/icons/earbuds-icon.svg'
      },
      {
        id: 2,
        value: '3500mAh',
        label: 'Battery Capacity for Case',
        icon: 'https://static.priceoye.pk/icons/earbudscase-icon.svg'
      },
      {
        id: 3,
        value: 'No',
        label: 'Active Noise Cancellation',
        icon: 'https://static.priceoye.pk/icons/anc-icon.svg'
      },
      {
        id: 4,
        value: '2-3 Hrs',
        label: 'Playtime',
        icon: 'https://static.priceoye.pk/icons/playtime-icon.svg'
      }
    ])

    const specCards = ref([
      {
        id: 1,
        title: 'General Features',
        type: 'large',
        specs: [
          { name: 'Noise Cancellation', value: 'No' },
          { name: 'Water Resistant', value: 'IPX7' },
          { name: 'Charging Interface', value: 'Micro USB' },
          { name: 'Auto Pairing', value: 'Yes' },
          { name: 'Compatibility', value: 'Android 5.0 iOS 9.0 and above' },
          { name: 'Mic', value: 'Yes' },
          { name: 'Driver Size', value: 'NS' }
        ]
      },
      {
        id: 2,
        title: 'Connectivity',
        type: 'small',
        specs: [
          { name: 'Bluetooth Version', value: '5.1' },
          { name: 'Bluetooth Range', value: 'Up to 10m' },
          { name: 'Microphone', value: 'Yes' }
        ]
      },
      {
        id: 3,
        title: 'Battery',
        type: 'small',
        specs: [
          { name: 'Capacity for buds', value: '50mAh' },
          { name: 'Capacity for Case', value: '3500mAh' },
          { name: 'Playtime', value: '2-3 Hrs' },
          { name: 'Charging Time', value: '1.5 Hrs' }
        ]
      }
    ])

    return {
      specBadges,
      specCards
    }
  },
  render() {
    return (
      <div class="specifications" id="specifications">
        <h2 class="specifications__title">Specifications</h2>
        <div class="specifications__container">
        <div class="specifications__badges">
          {this.specBadges.map(badge => (
            <div key={badge.id} class="spec-badge">
              <div class="spec-badge__icon">
                <img 
                  src={badge.icon} 
                  alt={badge.label}
                  class="spec-badge__icon-img"
                />
              </div>
              <div class="spec-badge__content">
                <div class="spec-badge__value">{badge.value}</div>
                <div class="spec-badge__label">{badge.label}</div>
              </div>
            </div>
          ))}
        </div>
</div>
        <div class="specifications__cards">
          {this.specCards.map(card => (
            <div key={card.id} class={`spec-card spec-card--${card.type}`}>
              <h3 class="spec-card__title">{card.title}</h3>
              <div class="spec-card__content">
                {card.specs.map((spec, index) => (
                  <div key={index} class="spec-item">
                    <span class="spec-item__name">{spec.name}:</span>
                    <span class="spec-item__value">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
      </div>
    )
  }
})
