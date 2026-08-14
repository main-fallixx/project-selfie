import { useEffect, useMemo, useState } from 'react';
import { apiGet, apiUpload, apiWrite } from '../api/client';
import { products, services, trustedLogos, galleryPhotos, reviews, blogPosts, successStories } from '../data/siteData';

const slug = (value) => String(value || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const formatBytes = (bytes) => bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;

function MediaPreview({ src, isVideo }) {
  const [details, setDetails] = useState('Reading file details…');

  useEffect(() => {
    let active = true;
    fetch(src)
      .then((response) => response.ok ? response.blob() : Promise.reject())
      .then((blob) => { if (active) setDetails(formatBytes(blob.size)); })
      .catch(() => { if (active) setDetails('File size unavailable'); });
    return () => { active = false; };
  }, [src]);

  const addMeta = (width, height, duration) => setDetails((current) => `${current} · ${width} × ${height}${duration ? ` · ${Math.round(duration)} sec` : ''}`);

  return <div className="admin-media-preview">
    {isVideo
      ? <video src={src} controls preload="metadata" onLoadedMetadata={(event) => addMeta(event.currentTarget.videoWidth, event.currentTarget.videoHeight, event.currentTarget.duration)} />
      : <img src={src} alt="Current website media" onLoad={(event) => addMeta(event.currentTarget.naturalWidth, event.currentTarget.naturalHeight)} />}
    <span className="admin-media-details">{details}</span>
  </div>;
}

const sections = {
  products: { label: 'Products & games', source: products, key: (item) => item.id, fields: [['title', 'Product name'], ['category', 'Category'], ['description', 'Description', 'textarea'], ['video', 'Product image or video URL', 'url'], ['badge', 'Badge']] },
  services: { label: 'Home-page services', source: services, key: (item) => item.id || slug(item.title), fields: [['title', 'Service title'], ['tag', 'Short tagline'], ['description', 'Description', 'textarea'], ['video', 'Service video URL', 'url']] },
  gallery: { label: 'Gallery photos', source: galleryPhotos, key: (item) => item.id || item.src, fields: [['src', 'Image filename or URL', 'url'], ['category', 'Category'], ['caption', 'Caption']] },
  trusted_logos: { label: 'Client logos', source: trustedLogos, key: (item) => item.id || slug(item.name), fields: [['name', 'Client name'], ['image', 'Logo image URL', 'url']] },
  reviews: { label: 'Customer reviews', source: reviews, key: (item) => item.id || slug(item.name), fields: [['name', 'Customer name'], ['type', 'Event type / role'], ['quote', 'Review', 'textarea']] },
  blog: { label: 'Blog posts', source: blogPosts, key: (item) => item.id, fields: [['title', 'Article title'], ['category', 'Category'], ['excerpt', 'Short summary', 'textarea'], ['date', 'Publish date', 'date'], ['readTime', 'Reading time'], ['url', 'Article link', 'url']] },
  success_stories: { label: 'Success stories', source: successStories, key: (item) => item.id, fields: [['client', 'Client / event name'], ['type', 'Event type'], ['location', 'Location'], ['date', 'Event date'], ['excerpt', 'Summary', 'textarea']] },
};

function makeItem(section, item = {}) {
  return { ...item, key: item.key || section.key(item) || '', sort_order: item.sort_order ?? 0 };
}

export default function ContentManager() {
  const [sectionName, setSectionName] = useState('products');
  const [items, setItems] = useState([]);
  const [selectedKey, setSelectedKey] = useState('');
  const [status, setStatus] = useState('');
  const [isLive, setIsLive] = useState(false);
  const [uploadFolder, setUploadFolder] = useState('products');
  const [uploadedUrl, setUploadedUrl] = useState('');
  const section = sections[sectionName];

  const selected = useMemo(() => items.find((item) => item.key === selectedKey) || null, [items, selectedKey]);

  const load = async () => {
    setStatus('Loading existing website data…');
    try {
      const liveItems = await apiGet(`content?collection=${sectionName}`);
      const nextItems = liveItems.length ? liveItems.map((item) => makeItem(section, item)) : section.source.map((item) => makeItem(section, item));
      setItems(nextItems);
      setSelectedKey(nextItems[0]?.key || '');
      setIsLive(liveItems.length > 0);
      setStatus(liveItems.length ? 'Showing published live content.' : 'Showing the current website data. Edit an item and publish it to create its live version.');
    } catch {
      const nextItems = section.source.map((item) => makeItem(section, item));
      setItems(nextItems);
      setSelectedKey(nextItems[0]?.key || '');
      setIsLive(false);
      setStatus('Showing current website data. The live API is unavailable, so publishing is disabled until XAMPP is running.');
    }
  };

  useEffect(() => { load(); }, [sectionName]);

  const updateSelected = (field, value) => setItems(items.map((item) => item.key === selectedKey ? { ...item, [field]: value } : item));
  const mediaUrl = (field, value) => {
    if (!value) return '';
    if (sectionName === 'gallery' && !value.startsWith('/') && !value.startsWith('http')) return `/assets/images/gallery/${value}.jpg`;
    return value;
  };
  const addItem = () => {
    const item = makeItem(section, { id: `new-${Date.now()}`, key: `new-${Date.now()}` });
    setItems([...items, item]);
    setSelectedKey(item.key);
    setStatus('New item ready. Complete its details, then publish.');
  };
  const save = async () => {
    if (!selected) return;
    if (!selected.key || section.fields.some(([field]) => !String(selected[field] || '').trim())) {
      setStatus('Complete every required field before publishing.');
      return;
    }
    const payload = Object.fromEntries(section.fields.map(([field]) => [field, selected[field] || '']));
    if (selected.id) payload.id = selected.id;
    try {
      await apiWrite(`content?collection=${sectionName}`, 'PUT', { key: selected.key, sort_order: selected.sort_order, payload });
      setIsLive(true);
      setStatus('Published successfully. This item is now stored on the live server.');
    } catch {
      setStatus('Publishing failed. Start XAMPP Apache/MySQL and verify your PHP admin login.');
    }
  };
  const remove = async () => {
    if (!selected || !window.confirm(`Remove “${selected.title || selected.name || selected.client || selected.key}”?`)) return;
    try {
      await apiWrite(`content?collection=${sectionName}&key=${encodeURIComponent(selected.key)}`, 'DELETE');
      setItems(items.filter((item) => item.key !== selected.key));
      setSelectedKey(items.find((item) => item.key !== selected.key)?.key || '');
      setStatus('Removed from the live collection.');
    } catch { setStatus('Could not remove this item from the live server.'); }
  };
  const upload = async (event, field = null) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const fieldFolder = sectionName === 'products' ? 'products' : sectionName === 'services' ? 'videos' : sectionName === 'gallery' ? 'gallery' : sectionName === 'trusted_logos' ? 'logos' : uploadFolder;
      const result = await apiUpload(fieldFolder, file);
      setUploadedUrl(result.path);
      if (field) {
        updateSelected(field, result.path);
        setStatus('File uploaded and added to this item. Click Publish changes to make it live.');
      } else setStatus('Upload complete. Use this URL in the selected item, then publish.');
    }
    catch { setStatus('Upload failed. Check the PHP upload folder permissions and login.'); }
  };

  return <div className="admin-container">
    <section className="admin-panel">
      <span className="admin-panel-eyebrow">Website editor</span><h2>Edit existing website content</h2>
      <p style={{ color: '#a3a3ad' }}>Choose a website area, select an existing item, then update its normal fields. No JSON is required.</p>
      <div className="admin-btn-row">{Object.entries(sections).map(([key, value]) => <button key={key} type="button" className={`admin-btn ${sectionName === key ? 'admin-btn-primary' : 'admin-btn-ghost'}`} onClick={() => setSectionName(key)}>{value.label}</button>)}</div>
      {status && <p className={`admin-status ${isLive ? 'admin-status-success' : ''}`} style={{ marginTop: '1rem' }}>{status}</p>}
    </section>

    <section className="admin-panel">
      <span className="admin-panel-eyebrow">Media upload</span><h2>Add an image or video</h2>
      <div className="admin-form-grid"><label className="admin-label">File type<select className="admin-input" value={uploadFolder} onChange={(e) => setUploadFolder(e.target.value)}><option value="products">Product image</option><option value="gallery">Gallery photo</option><option value="logos">Client logo</option><option value="videos">Video</option><option value="blog">Blog image</option></select></label><label className="admin-label">Choose file<input className="admin-input" type="file" accept="image/*,video/*" onChange={upload} /></label></div>
      {uploadedUrl && <label className="admin-label" style={{ marginTop: '1rem' }}>Uploaded file URL<input className="admin-input" readOnly value={uploadedUrl} onFocus={(event) => event.target.select()} /></label>}
    </section>

    <section className="admin-panel"><div className="admin-panel-head"><div><span className="admin-panel-eyebrow">{section.label}</span><h2>{items.length} existing item{items.length === 1 ? '' : 's'}</h2></div><button type="button" className="admin-btn admin-btn-primary" onClick={addItem}>Add {section.label.slice(0, -1)}</button></div>
      <div className="admin-form-grid"><label className="admin-label">Select item<select className="admin-input" value={selectedKey} onChange={(event) => setSelectedKey(event.target.value)}>{items.map((item) => <option key={item.key} value={item.key}>{item.title || item.name || item.client || item.caption || item.key}</option>)}</select></label>{selected && <label className="admin-label">Display order<input className="admin-input" type="number" value={selected.sort_order} onChange={(event) => updateSelected('sort_order', event.target.value)} /></label>}</div>
      {selected && <div style={{ marginTop: '1rem' }}>{section.fields.map(([field, label, type]) => {
        const canUpload = ['products', 'services', 'gallery', 'trusted_logos'].includes(sectionName) && type === 'url';
        const acceptsVideo = sectionName === 'services';
        if (canUpload) return <div className="admin-label" key={field} style={{ marginBottom: '1rem' }}><span>Current {acceptsVideo ? 'video' : 'image'}</span><MediaPreview src={mediaUrl(field, selected[field])} isVideo={acceptsVideo} /><span className="admin-media-helper">Choose a replacement file. The website file location is handled automatically.<input className="admin-media-file" type="file" accept={acceptsVideo ? 'video/*' : 'image/*'} onChange={(event) => upload(event, field)} /></span></div>;
        return <label className="admin-label" key={field} style={{ marginBottom: '1rem' }}>{label}{type === 'textarea' ? <textarea className="admin-textarea" value={selected[field] || ''} onChange={(event) => updateSelected(field, event.target.value)} /> : <input className="admin-input" type={type || 'text'} value={selected[field] || ''} onChange={(event) => updateSelected(field, event.target.value)} />}</label>;
      })}<div className="admin-btn-row"><button type="button" className="admin-btn admin-btn-primary" onClick={save}>Publish changes</button>{isLive && <button type="button" className="admin-btn admin-btn-danger" onClick={remove}>Delete item</button>}</div></div>}
    </section>
  </div>;
}
