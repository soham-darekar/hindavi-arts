import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import {
  ArrowRight, BarChart3, ChevronDown, Heart, Menu, Package, Search, ShoppingBag,
  Star, User, X, SlidersHorizontal, LayoutDashboard, Users, ShoppingCart,
 ClipboardList, Palette, Box, RotateCcw, Check, Minus, Plus, Eye, EyeOff,
} from 'lucide-react'
import './App.css'
import handmadeIdolsImage from './assets/categories/handmade-idols.jpg.jpg'
import printedArtImage from './assets/categories/3D Printed art.jpg.jpg'
import religiousIdolsImage from './assets/categories/religious.jpg.jpg'
import heroGanesha from './assets/categories/heroGanesha.jpg.jpg'
const categories = [
  ['Handmade Idols', handmadeIdolsImage],

  ['3D Printed Art', printedArtImage],

  ['Personalized Gifts', 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=85'],

  ['Home Decor', 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=700&q=85'],

  ['Religious Idols', religiousIdolsImage],

  ['Miniatures', 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=700&q=85'],

  ['Customized Nameplates', 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=700&q=85'],

  ['Wedding Gifts', 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=700&q=85'],

  ['Corporate Gifts', 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=700&q=85'],

  ['Decorative Showpieces', 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=700&q=85'],
]

const products = [
  {id:1,name:'Serene Ganesha Idol',category:'Handmade Idols',material:'PLA+',description:'A finely detailed idol with a smooth hand-finished surface.',price:1499,original:1899,rating:4.9,reviews:84,status:'In stock',badge:'Bestseller',image:'https://images.unsplash.com/photo-1606293926249-ed3b8b8c8b6b?auto=format&fit=crop&w=800&q=90',colors:['Ivory','Gold','Maroon']},
  {id:2,name:'Personalized Memory Frame',category:'Personalized Gifts',material:'PLA',description:'A custom photo frame made to celebrate your favourite memory.',price:899,original:1199,rating:4.8,reviews:61,status:'In stock',badge:'20% OFF',image:'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=90',colors:['Natural','Rose','Walnut']},
  {id:3,name:'Royal Couple Miniature',category:'Miniatures',material:'Resin',description:'A collectible handcrafted miniature inspired by Indian heritage.',price:2299,original:2899,rating:4.7,reviews:46,status:'Only 4 left',badge:'New',image:'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=800&q=90',colors:['Gold','Ivory']},
  {id:4,name:'Custom Name Lamp',category:'Customized Nameplates',material:'PLA+',description:'A warm personalized lamp with a name or message of your choice.',price:1199,original:1499,rating:4.9,reviews:73,status:'In stock',badge:'Popular',image:'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=90',colors:['Warm White','Gold','Rose']},
  {id:5,name:'Mandala Wall Art',category:'Home Decor',material:'PLA',description:'Intricate geometric wall art with a premium hand-painted finish.',price:1799,original:2199,rating:4.6,reviews:38,status:'In stock',badge:'Trending',image:'https://images.unsplash.com/photo-1607351190091-1ec7bd67d26c?auto=format&fit=crop&w=800&q=90',colors:['Gold','Ivory','Black']},
  {id:6,name:'Keepsake Wedding Box',category:'Wedding Gifts',material:'Resin',description:'A personalized keepsake box for names, dates and treasured moments.',price:1399,original:1699,rating:4.8,reviews:52,status:'Out of stock',badge:'Made to order',image:'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=90',colors:['Ivory','Maroon','Gold']},
  {id:7,name:'Executive Desk Sculpture',category:'Corporate Gifts',material:'PLA+',description:'A contemporary desk sculpture designed for memorable gifting.',price:2499,original:2999,rating:4.7,reviews:29,status:'In stock',badge:'Corporate',image:'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=90',colors:['Black','Gold','White']},
  {id:8,name:'Floral Showpiece',category:'Decorative Showpieces',material:'PETG',description:'A sculptural floral accent for elegant shelves and console tables.',price:999,original:1299,rating:4.5,reviews:34,status:'In stock',badge:'New',image:'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=90',colors:['White','Pink','Gold']},
]

function readSaved(key, fallback=[]){ try{return JSON.parse(localStorage.getItem(key)) || fallback}catch{return fallback} }

function Header(){
  const [open,setOpen]=useState(false)
  const [search,setSearch]=useState('')
  const navigate=useNavigate()
  const wishlist=readSaved('wishlist')
  const cart=readSaved('cart')
  const submit=(e)=>{e.prevent?.();navigate(`/shop?q=${encodeURIComponent(search)}`)}
  return <>
    <div className="announcement">Handcrafted with love • Made in Pune • Free shipping above ₹999</div>
    <header className="nav-wrap">
      <nav className="navbar">
        <Link className="brand" to="/" aria-label="Hindavi Arts home"><img src="/assets/hindavi-logo.png" alt="Hindavi Arts"/></Link>
        <button className="menu-button" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
        <div className={`nav-links ${open?'open':''}`}>
          <NavLink to="/">Home</NavLink><NavLink to="/shop">Shop <ChevronDown size={14}/></NavLink>
          <NavLink to="/shop#categories">Categories</NavLink><NavLink to="/customize">Customize</NavLink>
          <NavLink to="/#about">About Us</NavLink><NavLink to="/#contact">Contact</NavLink>
        </div>
        <form className="global-search" onSubmit={submit}><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search creations" aria-label="Search products"/></form>
        <div className="nav-actions">
          <Link to="/account#wishlist" aria-label="Wishlist"><Heart/><span className="action-count">{wishlist.length}</span></Link>
          <Link to="/account#cart" aria-label="Shopping bag"><ShoppingBag/><span className="action-count">{cart.length}</span></Link>
          <Link className="login" to="/account">Login</Link>
        </div>
      </nav>
    </header>
  </>
}

function ProductCard({product, onQuick, onCart, onWishlist, wishlist=[]}){
  const saved=wishlist.includes(product.id)
  return <article className="product-card">
    <div className="product-image">
      <span className="product-label">{product.badge}</span>
      <button className={`wish ${saved?'saved':''}`} onClick={()=>onWishlist(product)} aria-label={`Add ${product.name} to wishlist`}><Heart size={18} fill={saved?'currentColor':'none'}/></button>
      <img src={product.image} alt={product.name} loading="lazy" onClick={() => onQuick(product)} style={{cursor:"pointer"}}/>
      <button className="quick-view" onClick={()=>onQuick(product)}>Quick View</button>
    </div>
    <div className="product-info">
      <p className="product-category">{product.category}</p><h3 onClick={() => onQuick(product)} style={{cursor:"pointer"}}>{product.name}</h3>
      <p className="product-description">{product.description}</p>
      <div className="rating"><Star size={13} fill="currentColor"/><strong>{product.rating}</strong><span>({product.reviews})</span></div>
      <div className="price-row"><strong>₹{product.price.toLocaleString('en-IN')}</strong><del>₹{product.original.toLocaleString('en-IN')}</del><span>{Math.round((1-product.price/product.original)*100)}% OFF</span></div>
      <p className={`availability ${product.status==='Out of stock'?'out':''}`}><span/> {product.status}</p>
      <div className="card-actions">
        <button className="add-cart" disabled={product.status==='Out of stock'} onClick={()=>onCart(product)}><ShoppingBag size={16}/> Add to Cart</button>
        <button className="customize-card" onClick={()=>onQuick(product)}>Customize</button>
      </div>
    </div>
  </article>
}

function QuickView({product,onClose,onCart,onWishlist}){
  const [color,setColor]=useState(product?.colors?.[0] || '')
  if(!product)return null
  return <div className="modal-backdrop" onMouseDown={onClose}><div className="quick-modal" onMouseDown={e=>e.stopPropagation()}>
    <button className="modal-close" onClick={onClose} aria-label="Close preview"><X/></button>
    <img src={product.image} alt={product.name}/>
    <div className="quick-copy"><p className="eyebrow">{product.category}</p><h2>{product.name}</h2><p>{product.description}</p>
      <div className="quick-price"><strong>₹{product.price.toLocaleString('en-IN')}</strong><del>₹{product.original.toLocaleString('en-IN')}</del></div>
      <p className="option-label">Available colours</p><div className="color-options">{product.colors.map(c=><button key={c} className={color===c?'selected':''} onClick={()=>setColor(c)}>{c}</button>)}</div>
      <div className="modal-actions"><button className="button primary" onClick={()=>onCart(product)}><ShoppingBag size={16}/> Add to Cart</button><button className="button secondary" onClick={()=>onWishlist(product)}><Heart size={16}/> Wishlist</button></div>
    </div>
  </div></div>
}
function useProducts() {
  const [apiProducts, setApiProducts] = useState([])

  useEffect(() => {
    let active = true

    fetch('http://127.0.0.1:8000/api/products?limit=100')
      .then(res => {
        if (!res.ok) throw new Error('Products API failed')
        return res.json()
      })
      .then(data => {
        if (!active) return

        setApiProducts((data.items || []).map(p => ({
          id: p.id,
          name: p.name,
          category: p.category,
          material: p.material || '',
          description: p.description || '',
          price: Number(p.discount_price ?? p.base_price),
          original: Number(p.base_price),
          rating: 4.8,
          reviews: 0,
          status: p.stock_quantity > 0 ? 'In stock' : 'Out of stock',
          badge: p.featured ? 'Featured' : 'New',
          image: p.images?.[0] || '',
          colors: p.available_colors || [],
          featured: p.featured,
          stock: p.stock_quantity,
        })))
      })
      .catch(error => console.error('Products API:', error))

    return () => { active = false }
  }, [])

  return apiProducts
}
function Home(){
  const products = useProducts()
  const [quick,setQuick]=useState(null)
  const [toast,setToast]=useState('')
  const [wishlist,setWishlist]=useState(()=>readSaved('wishlist'))
  const [cart,setCart]=useState(()=>readSaved('cart'))
  const notify=(text)=>{setToast(text);setTimeout(()=>setToast(''),2400)}
  const toggleWishlist=(p)=>{const next=wishlist.includes(p.id)?wishlist.filter(id=>id!==p.id):[...wishlist,p.id];setWishlist(next);localStorage.setItem('wishlist',JSON.stringify(next));notify(next.includes(p.id)?'Added to wishlist':'Removed from wishlist')}
  const addCart=(p)=>{if(p.status==='Out of stock')return;const next=[...cart,p.id];setCart(next);localStorage.setItem('cart',JSON.stringify(next));notify('Added to cart')}
  return <main id="top">
    {toast&&<div className="toast"><Check size={16}/>{toast}</div>}
    <section className="hero">
      <div className="hero-copy"><p className="eyebrow">HANDMADE • PERSONALIZED • UNIQUE</p><h1>Where Art Meets <em>Innovation</em></h1><p className="hero-description">Discover beautifully handcrafted idols, personalized gifts and unique 3D printed creations.</p><div className="hero-actions"><Link className="button primary" to="/shop">Explore Collection <ArrowRight size={18}/></Link><Link className="button secondary" to="/customize">Customize Your Product</Link></div><div className="social-proof"><div className="avatars"><span>AP</span><span>SM</span><span>RK</span></div><div><div className="stars">{[1,2,3,4,5].map(i=><Star key={i} size={14} fill="currentColor"/>)}</div><p>Trusted by 500+ happy customers</p></div></div></div>
      <div className="hero-art">
  <div className="gold-ring ring-one"/>
  <div className="gold-ring ring-two"/>

  <img
    className="hero-main"
    src={heroGanesha}
    alt="Premium handcrafted Ganesha idol"
  />

  <div className="floating-card left-card">
    <span className="card-icon">✦</span>
    <div>
      <strong>100% Handmade</strong>
      <small>Crafted with care</small>
    </div>
  </div>

  <div className="floating-card right-card">
    <span className="card-icon gift">🎁</span>
    <div>
      <strong>Made for You</strong>
      <small>Fully personalized</small>
    </div>
  </div>
</div></section>

    <SectionHeading eyebrow="DISCOVER OUR WORLD" title="Shop by Category" link="/shop"/>
    <section className="categories-section" id="categories"><div className="category-grid">{categories.map(([name,image],i)=><Link className="category-card" to={`/shop?category=${encodeURIComponent(name)}`} key={name}><img src={image} alt={name} loading="lazy"/><div className="category-overlay"><span>0{i+1}</span><h3>{name}</h3><ArrowRight size={18}/></div></Link>)}</div></section>

    <section className="featured" id="shop"><SectionHeading eyebrow="CURATED FOR YOU" title="Featured Creations" link="/shop"/><div className="product-grid">{products.slice(0,4).map(p=><ProductCard key={p.id} product={p} onQuick={setQuick} onCart={addCart} onWishlist={toggleWishlist} wishlist={wishlist}/>)}</div></section>
    <CollectionSection title="Best Sellers" products={products.slice().sort((a,b)=>b.reviews-a.reviews).slice(0,4)} wishlist={wishlist} setQuick={setQuick} addCart={addCart} toggleWishlist={toggleWishlist}/>
    <CollectionSection title="New Arrivals" products={[products[2],products[4],products[7],products[1]]} wishlist={wishlist} setQuick={setQuick} addCart={addCart} toggleWishlist={toggleWishlist}/>
    <section className="why"><SectionHeading eyebrow="THE HINDAVI PROMISE" title="Why Choose Hindavi Arts"/><div className="why-grid">{[['✦','Unique Designs','Original creations made to stand apart'],['◆','Premium Quality','Carefully selected materials and finishes'],['⌘','Customization','Made around your story and occasion'],['♡','Creative Gifting','Thoughtful gifts for every celebration']].map(([icon,title,text])=><article key={title}><span>{icon}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="custom-banner" id="customize"><div className="custom-copy"><p className="eyebrow">MAKE IT PERSONALLY YOURS</p><h2>Your Imagination,<br/><em>Our Creation</em></h2><p>Bring your ideas to life with personalized 3D printed creations made exclusively for you.</p><Link className="button light" to="/customize">Start Customizing <ArrowRight size={18}/></Link></div><div className="custom-image"><img src="https://images.unsplash.com/photo-1561839561-b13bcfe95249?auto=format&fit=crop&w=900&q=90" alt="Custom 3D art creation"/></div></section>
    <section className="process"><SectionHeading eyebrow="FROM IDEA TO CREATION" title="How Custom 3D Printing Works"/><div className="process-grid">{['Share Your Idea','Choose Details','Approve Preview','We Create & Deliver'].map((t,i)=><article key={t}><span>0{i+1}</span><h3>{t}</h3><p>{['Tell us about your design','Select material, size and finish','Confirm the final direction','Receive your handcrafted piece'][i]}</p></article>)}</div></section>
    <section className="testimonials">
      <SectionHeading eyebrow="CUSTOMER STORIES" title="Loved by Our Customers"/>
      <div className="review-grid">
        {[
          ['“The Ganesha idol is beautifully detailed and arrived perfectly packed.”', 'Anjali P.'],
          ['“They turned our anniversary memory into a gift we will treasure.”', 'Soham R.'],
          ['“Excellent communication and premium quality corporate gifting.”', 'Meera K.']
        ].map(([quote, name]) => (
          <article key={name}>
            <p>{quote}</p>
            <strong>{name}</strong>
            <small>Verified buyer</small>
          </article>
        ))}
      </div>
    </section>
    <section className="about" id="about"><div className="about-image"><img src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=900&q=85" alt="Artist crafting a handmade piece"/><div className="experience"><strong>5+</strong><span>Years of<br/>craftsmanship</span></div></div><div className="about-copy"><p className="eyebrow">OUR STORY</p><h2>Tradition Meets <em>Technology</em></h2><p>At Hindavi Arts, every creation begins with an idea and becomes a meaningful piece through traditional artistry and modern 3D technology.</p><div className="values"><div><span>01</span><p><strong>Premium Quality</strong><small>Carefully selected materials</small></p></div><div><span>02</span><p><strong>Unique Designs</strong><small>Created to stand apart</small></p></div><div><span>03</span><p><strong>Custom Made</strong><small>Designed around your story</small></p></div></div></div></section>
    <Newsletter/>
    <Footer/>
    <QuickView product={quick} onClose={()=>setQuick(null)} onCart={addCart} onWishlist={toggleWishlist} wishlist={wishlist}/>
  </main>
}

function SectionHeading({eyebrow,title,link}){return <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>{link&&<Link to={link}>View Collection <ArrowRight size={16}/></Link>}</div>}
function CollectionSection(props) {
  const items = Array.isArray(props.products) ? props.products : []

  return (
    <section className="collection">
      <SectionHeading eyebrow="EXPLORE THE EDIT" title={props.title} link="/shop" />
      <div className="product-grid">
        {items.filter(p => p && p.id != null).map(p => (
          <ProductCard
            key={p.id}
            product={p}
            onQuick={props.setQuick}
            onCart={props.addCart}
            onWishlist={props.toggleWishlist}
            wishlist={props.wishlist}
          />
        ))}
      </div>
    </section>
  )
}
function Shop(){
  const products = useProducts()
  const [search,setSearch]=useState(new URLSearchParams(window.location.search).get('q')||'')
  const [category,setCategory]=useState(new URLSearchParams(window.location.search).get('category')||'All')
  const [material,setMaterial]=useState('All')
  const [sort,setSort]=useState('Popular')
  const [quick,setQuick]=useState(null)
  const [wishlist,setWishlist]=useState(()=>readSaved('wishlist'))
  const [cart,setCart]=useState(()=>readSaved('cart'))
  const filtered=useMemo(()=>{
    let list=products.filter(p=>(category==='All'||p.category===category)&&(material==='All'||p.material===material)&&(p.name.toLowerCase().includes(search.toLowerCase())||p.category.toLowerCase().includes(search.toLowerCase())))
    if(sort==='Price low to high')list=[...list].sort((a,b)=>a.price-b.price)
    if(sort==='Price high to low')list=[...list].sort((a,b)=>b.price-a.price)
    if(sort==='Highest rated')list=[...list].sort((a,b)=>b.rating-a.rating)
    return list
  },[category,material,search,sort])
  const addCart=(p)=>{if(p.status==='Out of stock')return;const next=[...cart,p.id];setCart(next);localStorage.setItem('cart',JSON.stringify(next))}
  const toggleWishlist=(p)=>{const next=wishlist.includes(p.id)?wishlist.filter(id=>id!==p.id):[...wishlist,p.id];setWishlist(next);localStorage.setItem('wishlist',JSON.stringify(next))}
  return <main className="shop-page"><header className="shop-header"><p className="eyebrow">HANDMADE & PERSONALIZED</p><h1>Explore Our Collection</h1><p>Discover thoughtful gifts and art pieces crafted for meaningful moments.</p></header>
    <div className="shop-layout"><aside className="filters"><div className="filter-title"><h3><SlidersHorizontal size={16}/> Filters</h3><button onClick={()=>{setCategory('All');setMaterial('All');setSearch('')}}>Clear</button></div><label>Search<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products"/></label><label>Category<select value={category} onChange={e=>setCategory(e.target.value)}><option>All</option>{categories.map(([c])=><option key={c}>{c}</option>)}</select></label><label>Material<select value={material} onChange={e=>setMaterial(e.target.value)}><option>All</option>{['PLA','PLA+','ABS','PETG','TPU','Resin'].map(m=><option key={m}>{m}</option>)}</select></label><label>Price range<select><option>All prices</option><option>Under ₹1,000</option><option>₹1,000 - ₹2,000</option><option>Above ₹2,000</option></select></label></aside>
    <section className="shop-results"><div className="results-bar"><p><strong>{filtered.length}</strong> creations</p><label>Sort by<select value={sort} onChange={e=>setSort(e.target.value)}>{['Popular','Newest','Price low to high','Price high to low','Highest rated'].map(s=><option key={s}>{s}</option>)}</select></label></div><div className="product-grid shop-grid">{filtered.map(p=><ProductCard key={p.id} product={p} onQuick={setQuick} onCart={addCart} onWishlist={toggleWishlist} wishlist={wishlist}/>)}</div>{filtered.length===0&&<div className="empty-state"><Search/><h2>No creations found</h2><p>Try another category or search term.</p></div>}</section></div><QuickView product={quick} onClose={()=>setQuick(null)} onCart={addCart} onWishlist={toggleWishlist} wishlist={wishlist}/><Footer/></main>
}

function Customize(){
  const [color,setColor]=useState('Ivory')
  const [material,setMaterial]=useState('PLA+')
  const [quality,setQuality]=useState('Standard')
  const [quantity,setQuantity]=useState(1)
  const [text,setText]=useState('')
  const price=1499+(quality==='Premium Detail'?1200:quality==='High Quality'?650:0)+(material==='Resin'?500:0)
  return <main className="customizer-page"><header className="shop-header"><p className="eyebrow">CREATED ONLY FOR YOU</p><h1>Create Your Own 3D Design</h1></header><div className="customizer-layout"><section className="model-preview"><div className="model-stage"><div className="preview-object" style={{'--model-color':color==='Ivory'?'#f1e5cf':color==='Gold'?'#c99a35':color==='Maroon'?'#8b1538':'#6d7770'}}><div className="preview-head"/><div className="preview-body"/></div><div className="viewer-controls"><button aria-label="Reset view"><RotateCcw/></button><button aria-label="Zoom in"><Plus/></button><button aria-label="Zoom out"><Minus/></button></div></div><p><Box size={16}/> Preview shown for configuration; upload a GLB/GLTF model for a final 3D preview.</p></section>
    <aside className="custom-form"><h2>Customize your creation</h2><label>Custom text<input value={text} onChange={e=>setText(e.target.value)} placeholder="Your name or message"/></label><label>Material<select value={material} onChange={e=>setMaterial(e.target.value)}>{['PLA','PLA+','ABS','PETG','TPU','Resin'].map(m=><option key={m}>{m}</option>)}</select></label><label>Quality<select value={quality} onChange={e=>setQuality(e.target.value)}><option>Draft</option><option>Standard</option><option>High Quality</option><option>Premium Detail</option></select></label><label>Colour</label><div className="color-options">{['Ivory','Gold','Maroon','Sage'].map(c=><button key={c} className={color===c?'selected':''} onClick={()=>setColor(c)}>{c}</button>)}</div><label>Reference image<input type="file" accept="image/*"/></label><label>Special instructions<textarea rows="3" placeholder="Tell us about dimensions or finishing"/></label><div className="quantity-row"><span>Quantity</span><div><button onClick={()=>setQuantity(Math.max(1,quantity-1))}><Minus/></button><strong>{quantity}</strong><button onClick={()=>setQuantity(quantity+1)}><Plus/></button></div></div><div className="estimate"><span>Estimated price</span><strong>₹{(price*quantity).toLocaleString('en-IN')}</strong></div><button className="button primary" onClick={()=>alert('Customization saved. Our team will review it before checkout.')}>Save & Request Quote</button></aside></div><Footer/></main>
}

function Account() {
  const navigate = useNavigate()

  const [customer, setCustomer] = useState(null)
  const [checking, setChecking] = useState(true)
  const [activeSection, setActiveSection] = useState('Overview')

  const [mode, setMode] = useState('login')
  const [otpStep, setOtpStep] = useState(false)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const [resendTimer, setResendTimer] = useState(0)

  const API = import.meta.env.VITE_API_URL || 'http://localhost:8000'

  useEffect(() => {
    const verifyCustomer = async () => {
      const token = sessionStorage.getItem('hindavi-customer-token')

      if (!token) {
        setChecking(false)
        return
      }

      try {
        const response = await fetch(`${API}/api/customer/me`, {
          headers: { Authorization: `Bearer ${token}` }
        })

        if (!response.ok) throw new Error('Session expired')

        const user = await response.json()
        setCustomer(user)
      } catch {
        sessionStorage.removeItem('hindavi-customer-token')
        sessionStorage.removeItem('hindavi-customer')
        setCustomer(null)
      } finally {
        setChecking(false)
      }
    }

    verifyCustomer()
  }, [API])

  useEffect(() => {
    if (resendTimer <= 0) return

    const timer = setTimeout(() => {
      setResendTimer(value => value - 1)
    }, 1000)

    return () => clearTimeout(timer)
  }, [resendTimer])

  const saveCustomerSession = (data) => {
    if (!data.access_token || data.user?.role !== 'customer') {
      throw new Error('Customer authentication failed.')
    }

    sessionStorage.setItem('hindavi-customer-token', data.access_token)
    sessionStorage.setItem('hindavi-customer', JSON.stringify(data.user))

    setCustomer(data.user)
    setActiveSection('Overview')
    setPassword('')
    setOtp('')
  }

  const handleLogin = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch(`${API}/api/auth/customer/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Invalid email or password.')
      }

      saveCustomerSession(data)
    } catch (err) {
      setError(err.message || 'Unable to connect to server.')
    } finally {
      setLoading(false)
    }
  }

  const handleSendOTP = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      const response = await fetch(`${API}/api/auth/register/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          password
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Unable to send OTP.')
      }

      setOtpStep(true)
      setResendTimer(60)
      setSuccess(data.message || 'OTP sent successfully.')
    } catch (err) {
      setError(err.message || 'Unable to send OTP.')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOTP = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch(`${API}/api/auth/register/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          otp: otp.trim()
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'OTP verification failed.')
      }

      saveCustomerSession(data)
    } catch (err) {
      setError(err.message || 'OTP verification failed.')
    } finally {
      setLoading(false)
    }
  }

  const handleResendOTP = async () => {
    if (resendTimer > 0 || loading) return

    setError('')
    setSuccess('')
    setLoading(true)

    try {
      const response = await fetch(`${API}/api/auth/register/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          password
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Unable to resend OTP.')
      }

      setOtp('')
      setResendTimer(60)
      setSuccess(data.message || 'New OTP sent successfully.')
    } catch (err) {
      setError(err.message || 'Unable to resend OTP.')
    } finally {
      setLoading(false)
    }
  }

  const switchMode = (nextMode) => {
    setMode(nextMode)
    setOtpStep(false)
    setOtp('')
    setError('')
    setSuccess('')
    setPassword('')
    setResendTimer(0)
  }

  const handleLogout = () => {
    sessionStorage.removeItem('hindavi-customer-token')
    sessionStorage.removeItem('hindavi-customer')
    setCustomer(null)
    setEmail('')
    setPassword('')
    setActiveSection('Overview')
    navigate('/', { replace: true })
  }

  if (checking) {
    return <main className="dashboard-page">Checking customer session...</main>
  }

  if (!customer) {
    return (
      <main className="admin-login-page">
        <form
          className="admin-login-card"
          onSubmit={
            mode === 'login'
              ? handleLogin
              : otpStep
                ? handleVerifyOTP
                : handleSendOTP
          }
        >
          <p className="eyebrow">HINDAVI ARTS</p>

          <h1>
            {mode === 'login'
              ? 'Customer Login'
              : otpStep
                ? 'Verify Your Email'
                : 'Create Account'}
          </h1>

          <p>
            {mode === 'login'
              ? 'Sign in to access your account.'
              : otpStep
                ? `Enter the 6-digit OTP sent to ${email}.`
                : 'Register to enjoy your Hindavi Arts experience.'}
          </p>

          {mode === 'register' && !otpStep && (
            <>
              <label>
                Full Name
                <input
                  type="text"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  maxLength={120}
                  required
                />
              </label>

              <label>
                Phone Number
                <input
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="Enter your phone number"
                  required
                />
              </label>
            </>
          )}

          {!otpStep && (
            <>
              <label>
                Email address
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                />
              </label>

              <label>
                Password
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    minLength={mode === 'register' ? 8 : undefined}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(value => !value)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>
              </label>

              {mode === 'register' && (
                <small>Password must contain at least 8 characters.</small>
              )}
            </>
          )}

          {otpStep && (
            <label>
              6-Digit OTP
              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={otp}
                onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="Enter 6-digit OTP"
                required
              />
            </label>
          )}

          {error && <p className="form-error">{error}</p>}

          {success && (
            <p style={{ color: 'green', fontSize: '14px' }}>{success}</p>
          )}

          <button
            className="button primary"
            type="submit"
            disabled={loading || (otpStep && otp.length !== 6)}
          >
            {loading
              ? 'Please wait...'
              : mode === 'login'
                ? 'Login'
                : otpStep
                  ? 'Verify OTP & Create Account'
                  : 'Send Verification OTP'}
          </button>

          {mode === 'register' && otpStep && (
            <>
              <button
                type="button"
                className="back-link"
                onClick={handleResendOTP}
                disabled={loading || resendTimer > 0}
              >
                {resendTimer > 0 ? `Resend OTP in ${resendTimer}s` : 'Resend OTP'}
              </button>

              <button
                type="button"
                className="back-link"
                onClick={() => {
                  setOtpStep(false)
                  setOtp('')
                  setError('')
                  setSuccess('')
                }}
              >
                Change registration details
              </button>
            </>
          )}

          {!otpStep && (
            <button
              type="button"
              className="back-link"
              onClick={() => switchMode(mode === 'login' ? 'register' : 'login')}
            >
              {mode === 'login'
                ? "Don't have an account? Create Account"
                : 'Already have an account? Login'}
            </button>
          )}

          <button
            type="button"
            className="back-link"
            onClick={() => navigate('/')}
          >
            Continue Shopping
          </button>
        </form>
      </main>
    )
  }

  const menu = [
    ['Overview', LayoutDashboard],
    ['My Profile', User],
    ['My Orders', Package],
    ['Track Orders', ClipboardList],
    ['My Wishlist', Heart],
    ['My Cart', ShoppingCart],
    ['My Custom Requests', Palette],
    ['My Reviews', Star],
    ['My Addresses', Box],
    ['Notifications', BarChart3]
  ]

  const customerName = customer.name || customer.full_name || 'Customer'
  const customerEmail = customer.email || email || 'Not available'
  const customerPhone = customer.phone || 'Not available'

  const renderSection = () => {
    switch (activeSection) {
      case 'Overview':
        return (
          <>
            <p className="eyebrow">CUSTOMER DASHBOARD</p>
            <h1>Welcome back, {customerName}</h1>

            <div className="account-cards">
              <article>
                <Package />
                <strong>—</strong>
                <span>Active orders</span>
              </article>

              <article>
                <Heart />
                <strong>{readSaved('wishlist').length}</strong>
                <span>Wishlist items</span>
              </article>

              <article>
                <Palette />
                <strong>—</strong>
                <span>Custom requests</span>
              </article>
            </div>

            <div className="account-panel">
              <h2>Recent Orders</h2>
              <p>You have not placed any orders yet.</p>
              <button className="button primary" onClick={() => navigate('/')}>
                Start Shopping
              </button>
            </div>
          </>
        )

      case 'My Profile':
        return (
          <>
            <p className="eyebrow">ACCOUNT SETTINGS</p>
            <h1>My Profile</h1>

            <div className="account-panel">
              <h2>Personal Information</h2>
              <p><strong>Full Name:</strong> {customerName}</p>
              <p><strong>Email:</strong> {customerEmail}</p>
              <p><strong>Phone:</strong> {customerPhone}</p>
              <p><strong>Account Type:</strong> Customer</p>
              <p><small>Profile editing will be enabled after profile API integration.</small></p>
            </div>
          </>
        )

      case 'My Orders':
        return (
          <>
            <p className="eyebrow">PURCHASE HISTORY</p>
            <h1>My Orders</h1>
            <div className="account-panel">
              <h2>Your Orders</h2>
              <p>No orders found.</p>
              <button className="button primary" onClick={() => navigate('/')}>
                Browse Products
              </button>
            </div>
          </>
        )

      case 'Track Orders':
        return (
          <>
            <p className="eyebrow">ORDER UPDATES</p>
            <h1>Track Orders</h1>
            <div className="account-panel">
              <h2>Track Your Order</h2>
              <p>Your order tracking information will appear here after you place an order.</p>
            </div>
          </>
        )

      case 'My Cart':

        return (

          <>

            <p className="eyebrow">YOUR SELECTION</p>

            <h1>My Shopping Cart</h1>

            <div className="account-panel">

              <h2>Cart ({readSaved('cart').length} items)</h2>


              {products.filter(product => readSaved('cart').includes(product.id)).map(product => {

                const quantity = readSaved('cart').filter(id => id === product.id).length

                return (

                  <article className="product-card" key={product.id}>

                    <div className="product-image">

                      <img src={product.image} alt={product.name} />

                    </div>

                    <div className="product-info">

                      <h3>{product.name}</h3>

                      <p>Quantity: {quantity}</p>

                      <p><strong>₹{(product.price * quantity).toLocaleString('en-IN')}</strong></p>

                      <button className="button secondary" onClick={() => {

                        const updated = readSaved('cart').filter(id => id !== product.id)

                        localStorage.setItem('cart', JSON.stringify(updated))

                        window.location.reload()

                      }}>

                        Remove from Cart

                      </button>

                    </div>

                  </article>

                )

              })}


              {readSaved('cart').length === 0 && <p>Your shopping cart is empty.</p>}


              <h3>Total: ₹{products.reduce((total, product) =>

                total + product.price * readSaved('cart').filter(id => id === product.id).length, 0

              ).toLocaleString('en-IN')}</h3>


              <button className="button primary" onClick={() => navigate('/shop')}>

                Continue Shopping

              </button>

            </div>

          </>

        )


      case 'My Wishlist':
        return (
          <>
            <p className="eyebrow">SAVED ITEMS</p>
            <h1>My Wishlist</h1>
            <div className="account-panel">
              <h2>Wishlist ({readSaved('wishlist').length})</h2>
              <div className="wishlist-grid">
                {products.filter(product => readSaved('wishlist').includes(product.id)).map(product => (
                  <article className="product-card" key={product.id}>
                    <div className="product-image">
                      <img src={product.image} alt={product.name} />
                    </div>
                    <div className="product-info">
                      <p className="product-category">{product.category}</p>
                      <h3 onClick={() => onQuick(product)} style={{cursor:"pointer"}}>{product.name}</h3>
                      <p className="price-row"><strong>₹{product.price.toLocaleString('en-IN')}</strong></p>
                      <button className="button secondary" onClick={() => { const updated = readSaved('wishlist').filter(id => id !== product.id); localStorage.setItem('wishlist', JSON.stringify(updated)); window.location.reload(); }}>Remove from Wishlist</button>
                    </div>
                  </article>
                ))}
              </div>
              {readSaved('wishlist').length === 0 && <p>Your wishlist is empty.</p>}
              <button className="button primary" onClick={() => navigate('/shop')}>Explore Products</button>
            </div>
          </>
        )

      default:
        return (
          <>
            <p className="eyebrow">MY ACCOUNT</p>
            <h1>{activeSection}</h1>
            <div className="account-panel">
              <h2>{activeSection}</h2>
              <p>This section is ready for integration. Its functionality will be connected in the next development step.</p>
            </div>
          </>
        )
    }
  }

  return (
    <main className="dashboard-page">
      <aside className="account-sidebar">
        <h2>My Account</h2>

        {menu.map(([name, Icon]) => (
          <button
            key={name}
            type="button"
            className={activeSection === name ? 'active' : ''}
            onClick={() => setActiveSection(name)}
          >
            <Icon size={17} />
            {name}
          </button>
        ))}

        <button className="logout" type="button" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <section className="account-content">
        {renderSection()}
      </section>
    </main>
  )
}
function Admin(){
  const navigate = useNavigate()
  const [authorized, setAuthorized] = useState(false)
  const [active, setActive] = useState('Dashboard Overview')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    let cancelled = false

    const verifyAdmin = async () => {
      const token = sessionStorage.getItem('hindavi-admin-token')

      if (!token) {
        navigate('/admin/login', { replace: true })
        return
      }

      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/api/admin/me`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        if (!response.ok) throw new Error('Unauthorized')

        const user = await response.json()
        if (user.role !== 'admin') throw new Error('Not an admin')

        if (!cancelled) setAuthorized(true)
      } catch {
        sessionStorage.removeItem('hindavi-admin-token')
        sessionStorage.removeItem('hindavi-admin')

        if (!cancelled) navigate('/admin/login', { replace: true })
      }
    }

    verifyAdmin()

    return () => {
      cancelled = true
    }
  }, [navigate])
  const [adminProducts, setAdminProducts] = useState([])
  const [loadingProducts, setLoadingProducts] = useState(false)

  const emptyProduct = {
    name:'', sku:'', description:'', shortDescription:'',
    category:'Handmade Idols', basePrice:'', discountPrice:'',
    tax:'18', stock:'', material:'PLA', weight:'',
    dimensions:'', colors:'', sizes:'',
    customization:false, featured:false, status:'Draft',
    images:'', video:''
  }

  const [form, setForm] = useState(emptyProduct)

  const nav = [
    ['Dashboard Overview',LayoutDashboard],
    ['Products',Package],
    ['Categories',Box],
    ['Orders',ShoppingCart],
    ['Customers',Users],
    ['Customization Requests',Palette],
    ['Inventory',ClipboardList],
    ['Reviews',Star],
    ['Analytics',BarChart3]
  ]

  useEffect(() => {
    if (!authorized) return

    let cancelled = false

    const loadProducts = async () => {
      setLoadingProducts(true)
      try {
        const token = sessionStorage.getItem('hindavi-admin-token')
        const response = await fetch(
          `${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/api/admin/products`,
          { headers: { Authorization: `Bearer ${token}` } }
        )

        if (!response.ok) throw new Error('Could not load products')

        const data = await response.json()

        if (!cancelled) {
          setAdminProducts(data.items.map(p => ({
            id:p.id,
            name:p.name,
            sku:p.sku,
            description:p.description,
            shortDescription:p.short_description,
            category:p.category,
            basePrice:String(p.base_price),
            discountPrice:p.discount_price == null ? '' : String(p.discount_price),
            tax:String(p.tax_percent),
            stock:String(p.stock_quantity),
            material:p.material,
            weight:p.weight_grams == null ? '' : String(p.weight_grams),
            dimensions:p.dimensions,
            colors:(p.available_colors || []).join(', '),
            sizes:(p.available_sizes || []).join(', '),
            customization:p.customization_enabled,
            featured:p.featured,
            status:p.status === 'published' ? 'Published' : p.status === 'archived' ? 'Unpublished' : 'Draft',
            images:(p.images || []).join(', '),
            video:p.video_url || ''
          })))
        }
      } catch (error) {
        if (!cancelled) alert(error.message)
      } finally {
        if (!cancelled) setLoadingProducts(false)
      }
    }

    loadProducts()

    return () => { cancelled = true }
  }, [authorized])

  if (!authorized) {
    return <main className="admin-page">Verifying admin access...</main>
  }


  const API = import.meta.env.VITE_API_URL || 'http://localhost:8000'

  const apiRequest = async (url, method = 'GET', body = null) => {
    const token = sessionStorage.getItem('hindavi-admin-token')
    const response = await fetch(`${API}${url}`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(body ? { 'Content-Type': 'application/json' } : {})
      },
      ...(body ? { body: JSON.stringify(body) } : {})
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({}))
      throw new Error(error.detail || `Request failed (${response.status})`)
    }

    if (response.status === 204) return null
    return response.json()
  }
const uploadFiles = async (files) => {
  const formData = new FormData()

  files.forEach(file => {
    formData.append('files', file)
  })

  const token = sessionStorage.getItem('hindavi-admin-token')

  const response = await fetch(`${API}/api/admin/uploads`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`
    },
    body: formData
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.detail || 'File upload failed.')
  }

  return result.files
}
  const toApiPayload = (p) => ({
    name: p.name.trim(),
    sku: p.sku.trim(),
    description: p.description || '',
    short_description: p.shortDescription || '',
    category: p.category,
    images: (p.images || '').split(',').map(x => x.trim()).filter(x => /^https?:\/\//i.test(x)),
    video_url: /^https?:\/\//i.test(p.video || '') ? p.video : null,
    base_price: Number(p.basePrice || 0),
    discount_price: p.discountPrice === '' ? null : Number(p.discountPrice),
    tax_percent: Number(p.tax || 0),
    stock_quantity: Number(p.stock || 0),
    material: p.material || '',
    weight_grams: p.weight ? Number.parseFloat(p.weight) : null,
    dimensions: p.dimensions || '',
    available_colors: (p.colors || '').split(',').map(x => x.trim()).filter(Boolean),
    available_sizes: (p.sizes || '').split(',').map(x => x.trim()).filter(Boolean),
    customization_enabled: Boolean(p.customization),
    featured: Boolean(p.featured),
    status: p.status === 'Published' ? 'published' : p.status === 'Unpublished' ? 'archived' : 'draft'
  })

  const fromApiProduct = (p) => ({
    id: p.id,
    name: p.name,
    sku: p.sku,
    description: p.description,
    shortDescription: p.short_description,
    category: p.category,
    basePrice: String(p.base_price),
    discountPrice: p.discount_price == null ? '' : String(p.discount_price),
    tax: String(p.tax_percent),
    stock: String(p.stock_quantity),
    material: p.material,
    weight: p.weight_grams == null ? '' : String(p.weight_grams),
    dimensions: p.dimensions,
    colors: (p.available_colors || []).join(', '),
    sizes: (p.available_sizes || []).join(', '),
    customization: p.customization_enabled,
    featured: p.featured,
    status: p.status === 'published' ? 'Published' : p.status === 'archived' ? 'Unpublished' : 'Draft',
    images: (p.images || []).join(', '),
    video: p.video_url || ''
  })

  const openNew = () => {
    setEditingId(null)
    setForm(emptyProduct)
    setShowForm(true)
  }

  const openEdit = (product) => {
    setEditingId(product.id)
    setForm({ ...product })
    setShowForm(true)
  }

  const submitProduct = async (event) => {
    event.preventDefault()

    if (!form.name.trim() || !form.sku.trim()) {
      alert('Product name and SKU are required.')
      return
    }

    try {
      const saved = await apiRequest(
        editingId ? `/api/admin/products/${editingId}` : '/api/admin/products',
        editingId ? 'PUT' : 'POST',
        toApiPayload(form)
      )

      const mapped = fromApiProduct(saved)
      setAdminProducts(current =>
        editingId
          ? current.map(p => p.id === editingId ? mapped : p)
          : [mapped, ...current]
      )
      setShowForm(false)
      alert(editingId ? 'Product updated successfully.' : 'Product created successfully.')
    } catch (error) {
      alert(error.message)
    }
  }

  const duplicateProduct = async (product) => {
    const copy = {
      ...product,
      name: `${product.name} Copy`,
      sku: `${product.sku}-COPY`,
      status: 'Draft'
    }

    try {
      const saved = await apiRequest('/api/admin/products', 'POST', toApiPayload(copy))
      setAdminProducts(current => [fromApiProduct(saved), ...current])
      alert('Product duplicated successfully.')
    } catch (error) {
      alert(error.message)
    }
  }

  const deleteProduct = async (product) => {
    if (!window.confirm(`Delete "${product.name}"?`)) return

    try {
      await apiRequest(`/api/admin/products/${product.id}`, 'DELETE')
      setAdminProducts(current => current.filter(p => p.id !== product.id))
      alert('Product deleted successfully.')
    } catch (error) {
      alert(error.message)
    }
  }

  const toggleStatus = async (product, status) => {
    try {
      const saved = await apiRequest(
        `/api/admin/products/${product.id}`,
        'PUT',
        { status: status === 'Published' ? 'published' : status === 'Unpublished' ? 'archived' : 'draft' }
      )
      const mapped = fromApiProduct(saved)
      setAdminProducts(current => current.map(p => p.id === product.id ? mapped : p))
    } catch (error) {
      alert(error.message)
    }
  }

  const updateStock = async (product, value) => {
    const quantity = Number(value)
    if (!Number.isInteger(quantity) || quantity < 0) return

    try {
      const saved = await apiRequest(
        `/api/admin/products/${product.id}`,
        'PUT',
        { stock_quantity: quantity }
      )
      const mapped = fromApiProduct(saved)
      setAdminProducts(current => current.map(p => p.id === product.id ? mapped : p))
    } catch (error) {
      alert(error.message)
    }
  }


  return <main className="admin-page">
    <aside className="admin-sidebar">
      <div className="admin-brand"><img src="/assets/hindavi-logo.png" alt="Hindavi Arts"/><span>Admin</span></div>
      {nav.map(([name,Icon])=><button key={name} className={active===name?'active':''} onClick={()=>setActive(name)}><Icon size={17}/>{name}</button>)}
      
<button
  className="admin-logout"
  onClick={() => {
    sessionStorage.removeItem('hindavi-admin-token')
    sessionStorage.removeItem('hindavi-admin')
    navigate('/admin/login', { replace: true })
  }}
>
  <User size={17} />
  Logout
</button>

    </aside>
    <section className="admin-content">
      {active==='Dashboard Overview'&&<>
        <header><div><p className="eyebrow">BUSINESS OVERVIEW</p><h1>Good afternoon</h1></div><button className="button primary" onClick={openNew}>+ Add Product</button></header>
        <div className="stat-grid">{[['Total Revenue','₹1,24,500','+12.4%'],['Total Orders','38','+8.1%'],['Customers','214','+5.6%'],['Custom Requests','12','+3 new']].map(([name,value,delta])=><article key={name}><span>{name}</span><strong>{value}</strong><small>{delta}</small></article>)}</div>
        <div className="admin-grid"><article className="chart-panel"><div className="panel-heading"><h2>Monthly Revenue</h2><select><option>Last 6 months</option></select></div><div className="bar-chart">{[48,63,55,78,68,92].map((h,i)=><div key={i}><span style={{height:`${h}%`}}/><small>{['Jul','Aug','Sep','Oct','Nov','Dec'][i]}</small></div>)}</div></article><article className="status-panel"><h2>Order Status</h2>{[['Processing',12,'#8b1538'],['Printing',8,'#c99a35'],['Shipped',10,'#b79578'],['Delivered',6,'#6e7d67']].map(([name,value,color])=><div key={name}><span><i style={{background:color}}/>{name}</span><strong>{value}</strong></div>)}</article></div>
      </>}
      {active==='Products'&&<>
        <header><div><p className="eyebrow">CATALOG MANAGEMENT</p><h1>Products</h1></div><button className="button primary" onClick={openNew}>+ Add Product</button></header>
        <div className="product-table-wrap"><table className="product-table"><thead><tr><th>Product</th><th>SKU</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead><tbody>{adminProducts.map(p=><tr key={p.id}><td><strong>{p.name}</strong><small>{p.material}</small></td><td>{p.sku}</td><td>{p.category}</td><td><strong>₹{Number(p.discountPrice||p.basePrice||0).toLocaleString('en-IN')}</strong></td><td>{p.stock}</td><td><span className={`status-pill ${p.status==='Published'?'published':''}`}>{p.status}</span></td><td><div className="table-actions"><button onClick={()=>openEdit(p)}>Edit</button><button onClick={()=>duplicateProduct(p)}>Duplicate</button>{p.status==='Published'?<button onClick={()=>toggleStatus(p,'Unpublished')}>Unpublish</button>:<button onClick={()=>toggleStatus(p,'Published')}>Publish</button>}<button className="delete" onClick={()=>deleteProduct(p)}>Delete</button></div></td></tr>)}</tbody></table></div>
      </>}
      {active==='Categories'&&<><header><div><p className="eyebrow">CATALOG SETTINGS</p><h1>Categories</h1></div></header><div className="category-admin-grid">{categories.map(([name])=><article key={name}><Box size={18}/><strong>{name}</strong><button onClick={()=>{setActive('Products');setForm({...emptyProduct,category:name});setShowForm(true)}}>Add product</button></article>)}</div></>}
      {active==='Inventory'&&<><header><div><p className="eyebrow">STOCK CONTROL</p><h1>Inventory</h1></div></header><div className="inventory-grid">{adminProducts.map(p=><article key={p.id}><div><strong>{p.name}</strong><span>{p.sku}</span></div><label>Stock quantity<input type="number" min="0" value={p.stock} onChange={e=>updateStock(p,e.target.value)}/></label></article>)}</div></>}
      {active!=='Dashboard Overview'&&active!=='Products'&&active!=='Categories'&&active!=='Inventory'&&<><header><div><p className="eyebrow">ADMIN WORKSPACE</p><h1>{active}</h1></div></header><div className="admin-empty"><Package size={28}/><h2>{active} management</h2><p>This workspace is ready for connected business data and API operations.</p></div></>}
    </section>
    {showForm&&<div className="modal-backdrop" onMouseDown={()=>setShowForm(false)}><form className="product-form-modal" onSubmit={submitProduct} onMouseDown={e=>e.stopPropagation()}>
      <div className="product-form-header"><div><p className="eyebrow">{editingId?'UPDATE CATALOG ITEM':'NEW CATALOG ITEM'}</p><h2>{editingId?'Edit Product':'Add Product'}</h2></div><button type="button" onClick={()=>setShowForm(false)} aria-label="Close"><X/></button></div>
      <div className="product-form-grid">
        <label>Product Name *<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>
        <label>SKU *<input value={form.sku} onChange={e=>setForm({...form,sku:e.target.value})}/></label>
        <label className="wide">Short Description<textarea rows="2" value={form.shortDescription} onChange={e=>setForm({...form,shortDescription:e.target.value})}/></label>
        <label className="wide">Description<textarea rows="4" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label>
        <label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{categories.map(([name])=><option key={name}>{name}</option>)}</select></label>
        <label>Product Status<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option>Draft</option><option>Published</option><option>Unpublished</option></select></label>
        <label>Base Price<input type="number" min="0" value={form.basePrice} onChange={e=>setForm({...form,basePrice:e.target.value})}/></label>
        <label>Discount Price<input type="number" min="0" value={form.discountPrice} onChange={e=>setForm({...form,discountPrice:e.target.value})}/></label>
        <label>GST / Tax (%)<input type="number" min="0" value={form.tax} onChange={e=>setForm({...form,tax:e.target.value})}/></label>
        <label>Stock Quantity<input type="number" min="0" value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})}/></label>
        <label>Material<select value={form.material} onChange={e=>setForm({...form,material:e.target.value})}>{['PLA','PLA+','ABS','PETG','TPU','Resin'].map(m=><option key={m}>{m}</option>)}</select></label>
        <label>Weight<input value={form.weight} onChange={e=>setForm({...form,weight:e.target.value})} placeholder="250 g"/></label>
        <label>Dimensions<input value={form.dimensions} onChange={e=>setForm({...form,dimensions:e.target.value})} placeholder="10 x 8 x 12 cm"/></label>
        <label>Available Colors<input value={form.colors} onChange={e=>setForm({...form,colors:e.target.value})} placeholder="Ivory, Gold, Maroon"/></label>
        <label>Available Sizes<input value={form.sizes} onChange={e=>setForm({...form,sizes:e.target.value})} placeholder="Standard"/></label>
        <label className="wide file-input">
  Multiple Product Images
  <input
    type="file"
    accept="image/jpeg,image/png,image/webp"
    multiple
    onChange={async e => {
      const files = Array.from(e.target.files || [])
      if (!files.length) return

      try {
        const uploaded = await uploadFiles(files)
        setForm(current => ({
          ...current,
          images: [
            ...(current.images || '').split(',').map(x => x.trim()).filter(x => x.startsWith('http')),
            ...uploaded.map(file => file.secure_url)
          ].join(', ')
        }))
        alert('Images uploaded successfully!')
      } catch (error) {
        alert(error.message)
      }
      e.target.value = ''
    }}
  />
  {form.images && <small>{form.images.split(',').length} image(s) ready</small>}
</label>
        <label className="wide file-input">
  Product Video (optional)
  <input
    type="file"
    accept="video/mp4,video/webm,video/quicktime"
    onChange={async e => {
      const file = e.target.files?.[0]
      if (!file) return

      try {
        const uploaded = await uploadFiles([file])
        setForm(current => ({
          ...current,
          video: uploaded[0].secure_url
        }))
        alert('Video uploaded successfully!')
      } catch (error) {
        alert(error.message)
      }
      e.target.value = ''
    }}
  />
  {form.video && <small>Video uploaded successfully</small>}
</label>
        <label className="check-label"><input type="checkbox" checked={form.customization} onChange={e=>setForm({...form,customization:e.target.checked})}/>Customization enabled</label>
        <label className="check-label"><input type="checkbox" checked={form.featured} onChange={e=>setForm({...form,featured:e.target.checked})}/>Featured product</label>
      </div>
      <div className="product-form-actions"><button type="button" className="button secondary" onClick={()=>setShowForm(false)}>Cancel</button><button type="submit" className="button primary">{editingId?'Save Changes':'Create Product'}</button></div>
    </form></div>}
  </main>
}


function AdminLogin(){
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (event) => {
    event.preventDefault()

    if (!email.trim() || !password) {
      setError('Enter your admin email and password.')
      return
    }

    setError('')
    setLoading(true)

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:8000'}/api/auth/admin/login`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            password
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.detail || 'Invalid admin email or password.'
        )
      }

      if (!data.access_token || data.user?.role !== 'admin') {
        throw new Error('Admin authentication failed.')
      }

      sessionStorage.setItem(
        'hindavi-admin-token',
        data.access_token
      )

      sessionStorage.removeItem('hindavi-admin')

      navigate('/admin', { replace: true })

    } catch (err) {
      setError(
        err.message || 'Unable to connect to the server.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="admin-login-page">
      <form className="admin-login-card" onSubmit={submit}>
        <img src="/assets/hindavi-logo.png" alt="Hindavi Arts"/>

        <p className="eyebrow">AUTHORIZED ACCESS</p>
        <h1>Admin Login</h1>

        <label>
          Email address
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="admin@hindaviarts.com"
            autoComplete="username"
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter password"
            autoComplete="current-password"
            required
          />
        </label>

        {error && <p className="form-error">{error}</p>}

        <button
          className="button primary"
          type="submit"
          disabled={loading}
        >
          {loading ? 'Authenticating...' : 'Sign in to Dashboard'}
        </button>

        <Link className="back-link" to="/">
          Return to website
        </Link>
      </form>
    </main>
  )
}
function Newsletter(){return <section className="newsletter-section"><div><p className="eyebrow">THE HINDAVI LETTER</p><h2>Discover Something Beautiful</h2><p>New collections, handcrafted stories and special offers.</p></div><form onSubmit={e=>e.preventDefault()}><input type="email" required placeholder="Your email address" aria-label="Email address"/><button type="submit">Subscribe <ArrowRight size={16}/></button></form></section>}

function Footer(){return <footer id="contact"><div className="footer-brand"><img src="/assets/hindavi-logo.png" alt="Hindavi Arts"/><p>Where tradition, creativity and technology come together to make moments memorable.</p><a href="https://instagram.com" aria-label="Instagram">IG</a></div><div><h3>Explore</h3><Link to="/shop">Shop</Link><Link to="/shop#categories">Categories</Link><Link to="/customize">Customize</Link><Link to="/#about">Our Story</Link></div><div><h3>Contact</h3><p>7666657558</p><p>Wadachi Wadi Road, Undri, Pune</p></div><div className="newsletter"><a className="whatsapp" href="https://wa.me/917666657558" target="_blank" rel="noopener noreferrer">WhatsApp Us</a><Link className="admin-link" to="/admin/login">Admin Login</Link></div><div className="footer-bottom"><span>© 2026 Hindavi Arts</span><span>Create • Gift • Celebrate</span></div></footer>}

function NotFound(){return <main className="not-found"><p>404</p><h1>This creation could not be found</h1><Link className="button primary" to="/">Return Home</Link></main>}

export default function App(){return <BrowserRouter><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/shop" element={<Shop/>}/><Route path="/customize" element={<Customize/>}/><Route path="/account" element={<Account/>}/><Route path="/admin/login" element={<AdminLogin/>}/><Route path="/admin" element={<Admin/>}/><Route path="*" element={<NotFound/>}/></Routes></BrowserRouter>}










