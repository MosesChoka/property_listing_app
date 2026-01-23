import { Controller } from "@hotwired/stimumlus"

export default class extends Controller {
    connect() {
        this.onScroll = this.onScroll.bind(this)
        window.addEventListener("scroll", this.onScroll)
    }

    disconnect() {
        window.removeEventListener("scroll", this.onScroll)
    }

    onScroll() {
        if (window.scrollY > 10) {
            this.element.classList.add("bg-gray-900")
        } else {
            this.element.classList.remove("bg-gray-900")
        }
    }
 }