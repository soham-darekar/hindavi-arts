import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import {
  ArrowRight, BarChart3, ChevronDown, Heart, Menu, Package, Search, ShoppingBag,
  Star, User, X, SlidersHorizontal, LayoutDashboard, Users, ShoppingCart,
  ClipboardList, Palette, Box, RotateCcw, Check, Minus, Plus,
} from 'lucide-react'
import './App.css'

const categories = [
  ['Handmade Idols','https://images.unsplash.com/photo-1606293926249-ed3b8b8c8b6b?auto=format&fit=crop&w=700&q=85'],
  ['3D Printed Art','https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=700&q=85'],
  ['Personalized Gifts','https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=85'],
  ['Home Decor','https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=700&q=85'],
  ['Religious Idols','https://images.unsplash.com/photo-1567596388756-f6d710c8fc07?auto=format&fit=crop&w=700&q=85'],
  ['Miniatures','https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=700&q=85'],
  ['Customized Nameplates','https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=700&q=85'],
  ['Wedding Gifts','https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=700&q=85'],
  ['Corporate Gifts','https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=700&q=85'],
  ['Decorative Showpieces','https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=700&q=85'],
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
      <img src={product.image} alt={product.name} loading="lazy"/>
      <button className="quick-view" onClick={()=>onQuick(product)}>Quick View</button>
    </div>
    <div className="product-info">
      <p className="product-category">{product.category}</p><h3>{product.name}</h3>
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

function Home(){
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
      <div className="hero-art"><div className="gold-ring ring-one"/><div className="gold-ring ring-two"/><img className="hero-main" src="https://images.unsplash.com/photo-1606293926249-ed3b8b8c8b6b?auto=format&fit=crop&w=1000&q=90" alt="Premium handcrafted Ganesha idol"/><div className="floating-card left-card"><span className="card-icon">✦</span><div><strong>100% Handmade</strong><small>Crafted with care</small></div></div><div className="floating-card right-card"><span className="card-icon gift">🎁</span><div><strong>Made for You</strong><small>Fully personalized</small></div></div></div>
    </section>

    <SectionHeading eyebrow="DISCOVER OUR WORLD" title="Shop by Category" link="/shop"/>
    <section className="categories-section" id="categories"><div className="category-grid">{categories.map(([name,image],i)=><Link className="category-card" to={`/shop?category=${encodeURIComponent(name)}`} key={name}><img src={image} alt={name} loading="lazy"/><div className="category-overlay"><span>0{i+1}</span><h3>{name}</h3><ArrowRight size={18}/></div></Link>)}</div></section>

    <section className="featured" id="shop"><SectionHeading eyebrow="CURATED FOR YOU" title="Featured Creations" link="/shop"/><div className="product-grid">{products.slice(0,4).map(p=><ProductCard key={p.id} product={p} onQuick={setQuick} onCart={addCart} onWishlist={toggleWishlist} wishlist={wishlist}/>)}</div></section>
    <CollectionSection title="Best Sellers" products={products.slice().sort((a,b)=>b.reviews-a.reviews).slice(0,4)} wishlist={wishlist} setQuick={setQuick} addCart={addCart} toggleWishlist={toggleWishlist}/>
    <CollectionSection title="New Arrivals" products={[products[2],products[4],products[7],products[1]]} wishlist={wishlist} setQuick={setQuick} addCart={addCart} toggleWishlist={toggleWishlist}/>
    <section className="why"><SectionHeading eyebrow="THE HINDAVI PROMISE" title="Why Choose Hindavi Arts"/><div className="why-grid">{[['✦','Unique Designs','Original creations made to stand apart'],['◆','Premium Quality','Carefully selected materials and finishes'],['⌘','Customization','Made around your story and occasion'],['♢','Creative Gifting','Thoughtful gifts for every celebration']].map(([icon,title,text])=><article key={title}><span>{icon}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section className="custom-banner" id="customize"><div className="custom-copy"><p className="eyebrow">MAKE IT PERSONALLY YOURS</p><h2>Your Imagination,<br/><em>Our Creation</em></h2><p>Bring your ideas to life with personalized 3D printed creations made exclusively for you.</p><Link className="button light" to="/customize">Start Customizing <ArrowRight size={18}/></Link></div><div className="custom-image"><img src="https://images.unsplash.com/photo-1561839561-b13bcfe95249?auto=format&fit=crop&w=900&q=90" alt="Custom 3D art creation"/></div></section>
    <section className="process"><SectionHeading eyebrow="FROM IDEA TO CREATION" title="How Custom 3D Printing Works"/><div className="process-grid">{['Share Your Idea','Choose Details','Approve Preview','We Create & Deliver'].map((t,i)=><article key={t}><span>0{i+1}</span><h3>{t}</h3><p>{['Tell us about your design','Select material, size and finish','Confirm the final direction','Receive your handcrafted piece'][i]}</p></article>)}</div></section>
    <section className="testimonials"><SectionHeading eyebrow="CUSTOMER STORIES" title="Loved by Our Customers"/><div className="review-grid">{[['“The Ganesha idol is beautifully detailed and arrived perfectly packed.”','Anjali P.','Verified buyer'],['“They turned our anniversary memory into a gift we will treasure.”','Soham R.','Verified buyer'],['“Excellent communication and premium quality corporate gifting.”','Meera K.','Verified buyer']].map(([text,name,label])=><article key={name}><div className="stars">{[1,2,3,4,5].map(i=><Star key={i} size={14} fill="currentColor"/>)}</div><p>{text}</p><strong>{name}</strong><small>{label}</small></article>)}</div></section>
    <section className="about" id="about"><div className="about-image"><img src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=900&q=85" alt="Artist crafting a handmade piece"/><div className="experience"><strong>5+</strong><span>Years of<br/>craftsmanship</span></div></div><div className="about-copy"><p className="eyebrow">OUR STORY</p><h2>Tradition Meets <em>Technology</em></h2><p>At Hindavi Arts, every creation begins with an idea and becomes a meaningful piece through traditional artistry and modern 3D technology.</p><div className="values"><div><span>01</span><p><strong>Premium Quality</strong><small>Carefully selected materials</small></p></div><div><span>02</span><p><strong>Unique Designs</strong><small>Created to stand apart</small></p></div><div><span>03</span><p><strong>Custom Made</strong><small>Designed around your story</small></p></div></div></div></section>
    <Newsletter/>
    <Footer/>
    <QuickView product={quick} onClose={()=>setQuick(null)} onCart={addCart} onWishlist={toggleWishlist} wishlist={wishlist}/>
  </main>
}

function SectionHeading({eyebrow,title,link}){return <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>{link&&<Link to={link}>View Collection <ArrowRight size={16}/></Link>}</div>}
function CollectionSection(props){return <section className="collection"><SectionHeading eyebrow="EXPLORE THE EDIT" title={props.title} link="/shop"/><div className="product-grid">{props.products.map(p=><ProductCard key={p.id} product={p} onQuick={props.setQuick} onCart={props.addCart} onWishlist={props.toggleWishlist} wishlist={props.wishlist}/>)}</div></section>}

function Shop(){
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


function Account(){
  const navigate = useNavigate()

  const [customer, setCustomer] = useState(null)
  const [checking, setChecking] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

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
          headers: {
            Authorization: `Bearer ${token}`
          }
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
  }, [])

  const handleLogin = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch(`${API}/api/auth/customer/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Invalid email or password.')
      }

      if (!data.access_token || data.user?.role !== 'customer') {
        throw new Error('Customer authentication failed.')
      }

      sessionStorage.setItem('hindavi-customer-token', data.access_token)
      sessionStorage.setItem('hindavi-customer', JSON.stringify(data.user))

      setCustomer(data.user)
      setPassword('')
    } catch (err) {
      setError(err.message || 'Unable to connect to server.')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    sessionStorage.removeItem('hindavi-customer-token')
    sessionStorage.removeItem('hindavi-customer')
    setCustomer(null)
    setEmail('')
    setPassword('')
    navigate('/', { replace: true })
  }

  if (checking) {
    return <main className="dashboard-page">Checking customer session...</main>
  }

  if (!customer) {
    return (
      <main className="admin-login-page">
        <form className="admin-login-card" onSubmit={handleLogin}>
          <p className="eyebrow">HINDAVI ARTS</p>
          <h1>Customer Login</h1>
          <p>Sign in to access your account.</p>

          <label>
            Email address
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </label>

          {error && <p className="form-error">{error}</p>}

          <button className="button primary" type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Login'}
          </button>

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

  return (
    <main className="dashboard-page">
      <aside className="account-sidebar">
        <h2>My Account</h2>
        {menu.map(([name, Icon]) => (
          <button key={name}>
            <Icon size={17}/>
            {name}
          </button>
        ))}
      </aside>

      <section className="account-content">
        <p className="eyebrow">CUSTOMER DASHBOARD</p>
        <h1>Welcome back, {customer.name || customer.full_name || 'Customer'}</h1>

        <div className="account-cards">
          <article><Package/><strong>3</strong><span>Active orders</span></article>
          <article><Heart/><strong>{readSaved('wishlist').length}</strong><span>Wishlist items</span></article>
          <article><Palette/><strong>1</strong><span>Custom requests</span></article>
        </div>

        <div className="account-panel">
          <h2>Recent Order</h2>
          <p>HINDAVI-2026-1042 • Processing</p>
          <div className="progress"><span/><span/><span/><span/></div>
          <div className="progress-labels">
            <span>Confirmed</span>
            <span>Printing</span>
            <span>Quality check</span>
            <span>Shipped</span>
          </div>
        </div>

        <button className="logout" onClick={handleLogout}>Logout</button>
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
  if (!authorized) {
    return <main className="admin-page">Verifying admin access...</main>
  }
  const [adminProducts,setAdminProducts]=useState(()=>readSaved('admin-products',products.map(p=>({
    id:p.id,name:p.name,sku:`HA-${String(p.id).padStart(4,'0')}`,shortDescription:p.description,
    description:p.description,category:p.category,basePrice:p.original,discountPrice:p.price,tax:18,
    stock:p.status==='Out of stock'?0:p.status==='Only 4 left'?4:25,material:p.material,
    weight:'250 g',dimensions:'10 x 8 x 12 cm',colors:p.colors.join(', '),sizes:'Standard',
    customization:true,featured:p.badge==='Bestseller',status:p.status==='Out of stock'?'Unpublished':'Published',
    images:'',video:''
  }))))
  const emptyProduct={name:'',sku:'',description:'',shortDescription:'',category:'Handmade Idols',basePrice:'',discountPrice:'',tax:'18',stock:'',material:'PLA',weight:'',dimensions:'',colors:'',sizes:'',customization:false,featured:false,status:'Draft',images:'',video:''}
  const [form,setForm]=useState(emptyProduct)
  const nav=[['Dashboard Overview',LayoutDashboard],['Products',Package],['Categories',Box],['Orders',ShoppingCart],['Customers',Users],['Customization Requests',Palette],['Inventory',ClipboardList],['Reviews',Star],['Analytics',BarChart3]]

  const saveAdminProducts=(next)=>{
    setAdminProducts(next)
    localStorage.setItem('admin-products',JSON.stringify(next))
  }
  const openNew=()=>{setEditingId(null);setForm(emptyProduct);setShowForm(true)}
  const openEdit=(product)=>{setEditingId(product.id);setForm({...product});setShowForm(true)}
  const submitProduct=(event)=>{
    event.preventDefault()
    if(!form.name.trim()||!form.sku.trim()){
      alert('Product name and SKU are required.')
      return
    }
    if(editingId){
      saveAdminProducts(adminProducts.map(p=>p.id===editingId?{...form,id:editingId}:p))
    }else{
      saveAdminProducts([...adminProducts,{...form,id:Date.now()}])
    }
    setShowForm(false)
  }
  const duplicateProduct=(product)=>{
    saveAdminProducts([...adminProducts,{...product,id:Date.now(),name:`${product.name} Copy`,sku:`${product.sku}-COPY`,status:'Draft'}])
  }
  const deleteProduct=(product)=>{if(window.confirm(`Delete "${product.name}"?`))saveAdminProducts(adminProducts.filter(p=>p.id!==product.id))}
  const toggleStatus=(product,status)=>{
    saveAdminProducts(adminProducts.map(p=>p.id===product.id?{...p,status}:p))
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
      {active==='Inventory'&&<><header><div><p className="eyebrow">STOCK CONTROL</p><h1>Inventory</h1></div></header><div className="inventory-grid">{adminProducts.map(p=><article key={p.id}><div><strong>{p.name}</strong><span>{p.sku}</span></div><label>Stock quantity<input type="number" min="0" value={p.stock} onChange={e=>saveAdminProducts(adminProducts.map(item=>item.id===p.id?{...item,stock:e.target.value}:item))}/></label></article>)}</div></>}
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
        <label className="wide file-input">Multiple Product Images<input type="file" accept="image/*" multiple onChange={e=>setForm({...form,images:Array.from(e.target.files||[],f=>f.name).join(', ')})}/>{form.images&&<small>{form.images}</small>}</label>
        <label className="wide file-input">Product Video (optional)<input type="file" accept="video/*" onChange={e=>setForm({...form,video:e.target.files?.[0]?.name||''})}/>{form.video&&<small>{form.video}</small>}</label>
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

function Footer(){return <footer id="contact"><div className="footer-brand"><img src="/assets/hindavi-logo.png" alt="Hindavi Arts"/><p>Where tradition, creativity and technology come together to make moments memorable.</p><a href="https://instagram.com" aria-label="Instagram">IG</a></div><div><h3>Explore</h3><Link to="/shop">Shop</Link><Link to="/shop#categories">Categories</Link><Link to="/customize">Customize</Link><Link to="/#about">Our Story</Link></div><div><h3>Contact</h3><p>76666657558</p><p>Wadachi Wadi Road, Undri, Pune</p></div><div className="newsletter"><h3>Visit Our Store</h3><p>Monday – Saturday<br/>10:00 AM – 7:00 PM</p><Link className="whatsapp" to="/#contact">WhatsApp Us</Link><Link className="admin-link" to="/admin/login">Admin Login</Link></div><div className="footer-bottom"><span>© 2026 Hindavi Arts</span><span>Create • Gift • Celebrate</span></div></footer>}

function NotFound(){return <main className="not-found"><p>404</p><h1>This creation could not be found</h1><Link className="button primary" to="/">Return Home</Link></main>}

export default function App(){return <BrowserRouter><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/shop" element={<Shop/>}/><Route path="/customize" element={<Customize/>}/><Route path="/account" element={<Account/>}/><Route path="/admin/login" element={<AdminLogin/>}/><Route path="/admin" element={<Admin/>}/><Route path="*" element={<NotFound/>}/></Routes></BrowserRouter>}
