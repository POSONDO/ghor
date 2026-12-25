POSONDO GHOR - Public Website

1. Create a separate GitHub repository for the public website.
2. Upload the contents of this ZIP (index.html at repository root, plus store.html, product.html, css and js folders, .nojekyll).
3. Settings > Pages > Deploy from a branch > main / root.
4. Firebase Console > Firestore Database > Rules: review and publish the included firestore.rules to the SAME project. This is a project-wide rules change, not a GitHub deployment. Back up existing rules first. Admin UID is retained from the original project.
5. Test active products, product details, cart and a COD order. Orders are created as Pending. Verify in admin dashboard.
6. Dashboard View Store link must be changed to the new public GitHub Pages URL in the admin dashboard. This ZIP does not modify the separate admin repository.

Public site uses original Firebase config. Rules file is for Firestore only; GitHub upload does not publish it. Settings displayed: logo, slider, banner, homepage title/subtitle, theme colours. Other dashboard settings are not all implemented. Delivery fee remains 80 BDT in storefront code; verify before launch. Orders are client-submitted; before production implement trusted server-side pricing, stock and abuse protection. No live Firebase or browser end-to-end test performed.
