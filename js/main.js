document.addEventListener('alpine:init', () => {

    Alpine.data('gallery', () => ({
        images: [
            { src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2800&auto=format&fit=crop', alt: 'Salon' },
            { src: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=2000&auto=format&fit=crop', alt: 'Sypialnia' },
            { src: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?q=80&w=1000&auto=format&fit=crop', alt: 'Kuchnia' },
            { src: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop', alt: 'Łazienka' },
            { src: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1000&auto=format&fit=crop', alt: 'Detale' },
        ],
        open: false,
        current: 0,

        openAt(index) {
            this.current = index;
            this.open = true;
            document.body.style.overflow = 'hidden';
        },

        close() {
            this.open = false;
            document.body.style.overflow = '';
        },

        next() {
            this.current = (this.current + 1) % this.images.length;
        },

        prev() {
            this.current = (this.current - 1 + this.images.length) % this.images.length;
        }
    }));

    Alpine.data('mobileMenu', () => ({
        open: false,
        toggle() {
            this.open = !this.open;
        }
    }));

});
