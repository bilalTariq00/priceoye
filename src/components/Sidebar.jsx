import { defineComponent, ref, computed } from 'vue'
import { 
  X, 
  MapPin, 
  FileText, 
  Smartphone, 
  Watch, 
  Headphones, 
  Wind, 
  User, 
  Battery, 
  Speaker, 
  Tablet, 
  Laptop,
  ChevronRight,
  Star,
  HelpCircle,
  Briefcase,
  Phone,
  Shield,
  Newspaper,
  CreditCard,
  FileCheck,
  Settings
} from 'lucide-vue-next'
import '@/styles/components/sidebar.scss'

export default defineComponent({
  name: 'Sidebar',
  props: {
    isOpen: {
      type: Boolean,
      default: false
    }
  },
  emits: ['close'],
  setup(props, { emit }) {
    const categories = ref([
      { id: 1, name: 'Mobiles', icon: 'Smartphone', expanded: false },
      { id: 2, name: 'Smart Watches', icon: 'Watch', expanded: false },
      { id: 3, name: 'Wireless Earbuds', icon: 'Headphones', expanded: false },
      { id: 4, name: 'Air Purifiers', icon: 'Wind', expanded: false },
      { id: 5, name: 'Personal Cares', icon: 'User', expanded: false },
      { id: 6, name: 'Mobiles Accessories', icon: 'Smartphone', expanded: false },
      { id: 7, name: 'Bluetooth Speakers', icon: 'Speaker', expanded: false },
      { id: 8, name: 'Power Banks', icon: 'Battery', expanded: false },
      { id: 9, name: 'Tablets', icon: 'Tablet', expanded: false },
      { id: 10, name: 'Laptops', icon: 'Laptop', expanded: false }
    ])

    const popularLists = ref([
      'Best Earbuds Under 2000',
      'Best Earbuds Under 5000',
      'Best Gaming Earbuds',
      'Best ANC Earbuds'
    ])

    const mainNavigation = ref([
      { name: 'About', icon: 'HelpCircle' },
      { name: 'FAQS', icon: 'HelpCircle' },
      { name: 'Careers', icon: 'Briefcase' },
      { name: 'Contact', icon: 'Phone' },
      { name: 'Privacy Policy', icon: 'Shield' },
      { name: 'Press & Blog', icon: 'Newspaper' },
      { name: 'Installments Plan', icon: 'CreditCard' },
      { name: 'Terms & Condition', icon: 'FileCheck' },
      { name: 'Warranty Center', icon: 'Settings' }
    ])

    const toggleCategory = (categoryId) => {
      const category = categories.value.find(cat => cat.id === categoryId)
      if (category) {
        category.expanded = !category.expanded
      }
    }

    const handleClose = () => {
      emit('close')
    }

    const handlePopularListClick = (list) => {
      console.log('Popular list clicked:', list)
    }

    const handleMainNavClick = (nav) => {
      console.log('Main navigation clicked:', nav)
    }

    const getIconComponent = (iconName) => {
      const iconMap = {
        Smartphone,
        Watch,
        Headphones,
        Wind,
        User,
        Speaker,
        Battery,
        Tablet,
        Laptop,
        HelpCircle,
        Briefcase,
        Phone,
        Shield,
        Newspaper,
        CreditCard,
        FileCheck,
        Settings
      }
      return iconMap[iconName] || Smartphone
    }

    return {
      categories,
      popularLists,
      mainNavigation,
      toggleCategory,
      handleClose,
      handlePopularListClick,
      handleMainNavClick,
      getIconComponent,
      X,
      MapPin,
      FileText,
      ChevronRight
    }
  },
  render() {
    return (
      <div class={`sidebar ${this.isOpen ? 'sidebar--open' : ''}`}>
        <div class="sidebar__header">
          <button class="sidebar__close" onClick={this.handleClose}>
            <X size={20} />
          </button>
          
          <div class="sidebar__header-content">
          <div class="sidebar__logo">
            <img 
              src="https://static.priceoye.pk/images/logo.svg" 
              alt="Priceoye Logo"
              class="logo-image"
            />
            
          </div>
            
            <button class="btn btn--primary sidebar__login">Login</button>
            
            <div class="sidebar__nav-item">
              <MapPin size={16} class="nav-icon" />
              <span>Track my Order</span>
            </div>
            <div class="sidebar__nav-item">
              <FileText size={16} class="nav-icon" />
              <span>Launch a Complaint</span>
            </div>
          </div>
        </div>

        <div class="sidebar__content">

          <div class="sidebar__divider"></div>

          <div class="sidebar__section">
            <h3 class="sidebar__section-title">CATEGORIES</h3>
            <div class="sidebar__categories">
              {this.categories.map(category => {
                const IconComponent = this.getIconComponent(category.icon)
                return (
                  <div 
                    key={category.id} 
                    class="sidebar__category"
                    onClick={() => this.toggleCategory(category.id)}
                  >
                    <div class="category__content">
                      <IconComponent size={16} class="category__icon" />
                      <span class="category__name">{category.name}</span>
                      <ChevronRight 
                        size={12} 
                        class={`category__arrow ${category.expanded ? 'expanded' : ''}`}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div class="sidebar__section">
            <h3 class="sidebar__section-title">POPULAR LISTS</h3>
            <div class="sidebar__popular-lists">
              {this.popularLists.map((list, index) => (
                <button 
                  key={index}
                  class="popular-list-btn"
                  onClick={() => this.handlePopularListClick(list)}
                >
                  <Star size={14} class="popular-list-icon" />
                  <span>{list}</span>
                </button>
              ))}
            </div>
          </div>

          <div class="sidebar__section">
            <h3 class="sidebar__section-title">MAIN NAVIGATION</h3>
            <div class="sidebar__main-nav">
              {this.mainNavigation.map((nav, index) => {
                const IconComponent = this.getIconComponent(nav.icon)
                return (
                  <div 
                    key={index}
                    class="main-nav-item"
                    onClick={() => this.handleMainNavClick(nav.name)}
                  >
                    <IconComponent size={16} class="nav-icon" />
                    <span>{nav.name}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    )
  }
})