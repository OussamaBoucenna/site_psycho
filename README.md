# Centre Imane Belmadani - Website Documentation

## 🎯 Project Overview

Modern, professional website for Centre Imane Belmadani - Psychologue, featuring:
- Clean and elegant design with brand colors (#C2185B pink and dark gray)
- Fully responsive (mobile-first approach)
- Professional consultation booking system
- Complete formations management system
- Contact form with Google Maps integration
- Smooth animations and modern UI

## 📁 Project Structure

```
psycho/
├── index.html              # Homepage
├── about.html              # About page (À propos)
├── services.html           # Services/Consultations page
├── appointment.html        # Appointment booking page
├── formations.html         # Formations page
├── contact.html            # Contact page
├── assets/
│   ├── css/
│   │   └── style.css      # Main stylesheet
│   ├── js/
│   │   └── main.js        # JavaScript functionality
│   └── images/
│       ├── logo.png                      # (Required) Your clinic logo
│       ├── psychologist-placeholder.jpg   # Professional photo
│       ├── cabinet-placeholder.jpg        # Office/clinic photo
│       ├── therapy-individual.jpg         # Service illustrations
│       ├── therapy-couple.jpg
│       ├── therapy-children.jpg
│       ├── therapy-family.jpg
│       ├── therapy-online.jpg
│       ├── tests-psycho.jpg
│       ├── formation-tcc.jpg              # Formation images
│       ├── formation-trauma.jpg
│       ├── formation-enfants.jpg
│       ├── formation-past-1.jpg
│       ├── formation-past-2.jpg
│       ├── formation-past-3.jpg
│       └── formation-past-4.jpg
```

## 🎨 Brand Colors

- **Primary Pink:** #C2185B
- **Dark Pink:** #8E1244
- **Light Pink:** #E91E63
- **Secondary Dark Gray:** #2C3E50
- **Dark Gray:** #34495E
- **Light Gray:** #ECF0F1
- **Background:** #FAFAFA

## 📋 Features

### 1. Homepage (index.html)
- Hero section with logo and welcome message
- Introduction to Dr. Imane Belmadani
- Services overview with icons
- Advantages section (confidentiality, professionalism, etc.)
- Testimonials section
- Call-to-action buttons

### 2. About Page (about.html)
- Professional biography
- Educational timeline (diplomas & certifications)
- Methodology (4-step approach)
- Cabinet description and features
- Professional values
- Statistics (years of experience, patients, formations)

### 3. Services Page (services.html)
- Detailed service descriptions:
  - Individual Therapy
  - Couple Therapy
  - Children & Adolescents
  - Family Therapy
  - Online Consultations
  - Psychological Tests
- FAQ section for common questions

### 4. Appointment Page (appointment.html)
- Complete booking form with:
  - Personal information (name, email, phone)
  - Consultation type selection
  - Mode (in-office or online)
  - Date and time picker
  - Optional message
- Pricing information
- Important instructions
- Emergency contact information

### 5. Formations Page (formations.html)
- Three tabs system:
  - **Upcoming formations:** Cards with registration
  - **Current formations:** Progress tracking and documents
  - **Past formations:** Archive with statistics
- Registration modal with form
- Progress bars for ongoing trainings

### 6. Contact Page (contact.html)
- Contact information (address, phone, email, WhatsApp)
- Contact form
- Opening hours
- Google Maps integration
- FAQ section

## 🚀 Getting Started

### 1. Add Your Images

Replace placeholder images in `assets/images/` folder:

#### Required Images:
- **logo.png** (120x120px recommended) - Your clinic logo
- **psychologist-placeholder.jpg** (800x500px) - Professional photo of Dr. Belmadani
- **cabinet-placeholder.jpg** (600x400px) - Office interior photo

#### Service Images (600x500px recommended):
- therapy-individual.jpg
- therapy-couple.jpg
- therapy-children.jpg
- therapy-family.jpg
- therapy-online.jpg
- tests-psycho.jpg

#### Formation Images (400x300px recommended):
- formation-tcc.jpg
- formation-trauma.jpg
- formation-enfants.jpg
- formation-past-1.jpg (and 2, 3, 4)

### 2. Update Contact Information

Search and replace in all HTML files:
- `+213 XXX XXX XXX` → Your actual phone number
- `contact@imane-psy.dz` → Your actual email
- `Alger, Algérie` → Your actual address
- WhatsApp link: Update `https://wa.me/213XXXXXXXXX`

### 3. Update Google Maps

In `contact.html`, replace the iframe src with your actual location:
1. Go to Google Maps
2. Find your location
3. Click "Share" → "Embed a map"
4. Copy the iframe code
5. Replace the existing iframe in contact.html

### 4. Update Social Media Links

In all HTML files (footer section), replace `#` with your actual social media URLs:
```html
<a href="YOUR_FACEBOOK_URL" aria-label="Facebook">
<a href="YOUR_INSTAGRAM_URL" aria-label="Instagram">
<a href="YOUR_LINKEDIN_URL" aria-label="LinkedIn">
```

## 🔧 Customization

### Change Colors
Edit CSS variables in `assets/css/style.css`:
```css
:root {
    --primary-color: #C2185B;  /* Change to your color */
    --secondary-color: #2C3E50;
    /* ... other colors */
}
```

### Add More Services
Copy a service block in `services.html` and modify the content.

### Add More Formations
Copy a formation card in `formations.html` and update the details.

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- Desktop: 1200px+
- Tablet: 768px - 1024px
- Mobile: < 768px

## ✨ JavaScript Features

- Mobile navigation menu
- Smooth scrolling
- FAQ accordion
- Form validation
- Tab switching (formations)
- Modal windows
- Scroll-to-top button
- Scroll animations
- Counter animations for statistics

## 🔒 Forms Backend

Currently, forms display success messages without actual submission. To implement backend:

### Option 1: PHP (Simple)
Create `submit-form.php`:
```php
<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = $_POST['nom'];
    $email = $_POST['email'];
    // ... process form data
    
    // Send email
    mail("your@email.com", "New Appointment", $message);
    
    echo json_encode(['success' => true]);
}
?>
```

Update JavaScript in `main.js` to use fetch API.

### Option 2: Third-Party Services
- **Formspree** (formspree.io) - Easy form backend
- **EmailJS** (emailjs.com) - Send emails from JavaScript
- **Google Forms** - Embed Google Forms

### Option 3: Backend Framework
- Node.js + Express
- Python + Flask/Django
- Any backend you prefer

## 🌐 Deployment

### Option 1: Shared Hosting
1. Upload all files via FTP
2. Ensure correct file permissions
3. Access via your domain

### Option 2: Netlify (Recommended for Static Sites)
1. Create Netlify account
2. Drag and drop your project folder
3. Configure custom domain
4. Enable form handling (built-in)

### Option 3: GitHub Pages
1. Create GitHub repository
2. Push your code
3. Enable GitHub Pages in settings
4. Access via yourname.github.io/repo-name

## 📊 SEO Optimization

Already included:
- Meta descriptions on all pages
- Semantic HTML structure
- Alt tags for images (add your descriptions)
- Proper heading hierarchy
- Fast loading times

### To Improve:
1. Add actual image alt descriptions
2. Create sitemap.xml
3. Add robots.txt
4. Set up Google Analytics
5. Submit to Google Search Console

## 🔍 Testing Checklist

- [ ] Test all navigation links
- [ ] Test mobile menu
- [ ] Test all forms (validation and submission)
- [ ] Test on different browsers (Chrome, Firefox, Safari, Edge)
- [ ] Test on mobile devices
- [ ] Test all buttons and CTAs
- [ ] Verify all images load correctly
- [ ] Check Google Maps integration
- [ ] Test WhatsApp button link
- [ ] Verify social media links
- [ ] Check for typos and content accuracy

## 📞 Support Information to Update

Update these details throughout the site:
1. Phone numbers
2. Email addresses
3. Physical address
4. Opening hours
5. Pricing (in appointment.html)
6. Services descriptions
7. Biography and qualifications
8. Formation details and dates

## 🎓 Training Content

Remember to:
- Update formation dates before they pass
- Move completed formations to "Past" section
- Update current formations progress
- Add new upcoming formations regularly

## 💡 Tips

1. **Images:** Use compressed images (TinyPNG.com) for faster loading
2. **Testing:** Test forms before going live
3. **Backup:** Keep backup of original files
4. **Updates:** Regularly update formation dates and content
5. **Mobile:** Always check on real mobile devices

## 📝 License & Credits

- Font: Poppins (Google Fonts)
- Icons: Font Awesome 6.4.0
- Design: Custom professional design

## 🆘 Common Issues

### Images Not Showing
- Check file names match exactly (case-sensitive)
- Verify images are in correct folder
- Check file extensions (.jpg, .png)

### Forms Not Working
- Implement backend solution (see Forms Backend section)
- Check JavaScript console for errors

### Mobile Menu Not Opening
- Verify JavaScript is loaded
- Check browser console for errors

## 📧 Contact for Support

For technical assistance or customization requests, contact your web developer.

---

**Built with ❤️ for Centre Imane Belmadani**
