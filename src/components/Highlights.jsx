import { defineComponent, ref } from 'vue'
import '@/styles/components/highlights.scss'

export default defineComponent({
  name: 'Highlights',
  setup() {
    const highlights = ref([
      {
        id: 1,
        title: 'The Clear Sound',
        description: 'The M10 TWS Earbuds provide high-quality audio. These earbuds are equipped with innovative sound gadgets that produce crystal-clear sound with powerful bass and sharp treble, letting you experience your favorite tunes and movies.',
        image: 'https://images.priceoye.pk/media/m10-tws-wireless-bluetooth-earbuds/m10-tws-wireless-bluetooth-earbuds-gc3rk.jpg'
      },
      {
        id: 2,
        title: 'The real freedom of wireless',
        description: 'With the M10 TWS Earbuds, you can say goodbye to twisted cables. These earbuds provide real wireless independence, enabling you to listen to music or make phone conversations without the inconvenience of cords.  ',
        image: 'https://images.priceoye.pk/media/m10-tws-wireless-bluetooth-earbuds/m10-tws-wireless-bluetooth-earbuds-6l9nw.jpg'
      },
      {
        id: 3,
        title: 'Touching Controls That Are Easy to Use',
        description: 'With a simple touch on the earphones, you can easily play/pause songs, change songs, answer/reject phone calls, and activate voice assistants, giving easy and hands-free management of your audio enjoyment. ',
        image: 'https://images.priceoye.pk/media/m10-tws-wireless-bluetooth-earbuds/m10-tws-wireless-bluetooth-earbuds-4idvi.jpg'
      },
      {
        id: 4,
        title: 'Battery Life is Extensive',
        description: 'The M10 TWS Earbuds have a lengthy battery life that will keep you going all day. The earbuds last up to 5 hours on a single charge, allowing you to listen to music or make phone calls without stressing about going out of battery.',
        image: 'https://images.priceoye.pk/media/m10-tws-wireless-bluetooth-earbuds/m10-tws-wireless-bluetooth-earbuds-ztg8y.jpg'
      },
      {
        id: 5,
        title: 'Waterproofing IPX7',
        description: 'The M10 TWS Earbuds are sweatproof and waterproof and have an IPX7 waterproofing certification to handle your active lifestyles. Those earphones will maintain up with you whether you are working out, jogging, or caught in the rain, delivering consistent efficiency in all weather situations.',
        image: 'https://images.priceoye.pk/media/m10-tws-wireless-bluetooth-earbuds/m10-tws-wireless-bluetooth-earbuds-nq78o.png'
      },
      {
        id: 6,
        title: 'Continuous Linking',
        description: 'The M10 TWS Earbuds are compatible with any Bluetooth-enabled device. They are accessible with a broad variety of devices, like smartphones, tablets, computers, and more, making it simple to share to listen to your music.',
        image: 'https://images.priceoye.pk/media/m10-tws-wireless-bluetooth-earbuds/m10-tws-wireless-bluetooth-earbuds-68jpd.jpg'
      }
    ])

    return {
      highlights
    }
  },
  render() {
    return (
        <>
         <h2 class="highlights__title">Highlights</h2>
      <div class="highlights" id="highlights">
       
        <div class="highlights__container">
          
          <div class="highlights__grid">
            {this.highlights.map(highlight => (
              <div key={highlight.id} class="highlight-card">
                <div class="highlight-card__image">
                  <img 
                    src={highlight.image} 
                    alt={highlight.title}
                    class="highlight-card__img"
                  />
                </div>
                <div class="highlight-card__content">
                  <h3 class="highlight-card__title">{highlight.title}</h3>
                  <p class="highlight-card__description">{highlight.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      </>
    )
  }
})
