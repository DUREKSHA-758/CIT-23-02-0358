class CountdownTimer {
    constructor() {
        this.events = [];
        this.intervals = {};
        this.init();
    }

    async init() {
        await this.loadEvents();
        this.setupEventForm();
        this.startCountdowns();
    }

    async loadEvents() {
        try {
            const response = await fetch('/api/events');
            this.events = await response.json();
            this.renderEvents();
        } catch (error) {
            console.error('Failed to load events:', error);
        }
    }

    setupEventForm() {
        const form = document.getElementById('eventForm');
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const name = document.getElementById('eventName').value;
            const date = document.getElementById('eventDate').value;
            const description = document.getElementById('eventDescription').value;

            try {
                const response = await fetch('/api/events', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ name, date, description }),
                });

                if (response.ok) {
                    form.reset();
                    await this.loadEvents();
                    this.startCountdowns();
                }
            } catch (error) {
                console.error('Failed to create event:', error);
            }
        });
    }

    renderEvents() {
        const eventsList = document.getElementById('eventsList');
        
        if (this.events.length === 0) {
            eventsList.innerHTML = '<div class="no-events">No events yet. Add your first event above!</div>';
            return;
        }

        eventsList.innerHTML = this.events.map(event => `
            <div class="event-card" data-id="${event._id}">
                <div class="event-header">
                    <h3 class="event-name">${event.name}</h3>
                    <button class="delete-btn" onclick="timer.deleteEvent('${event._id}')">Delete</button>
                </div>
                <div class="event-date">${new Date(event.date).toLocaleString()}</div>
                ${event.description ? `<div class="event-description">${event.description}</div>` : ''}
                <div class="countdown-display" id="countdown-${event._id}">
                    <!-- Countdown will be inserted here -->
                </div>
            </div>
        `).join('');
    }

    startCountdowns() {
        // Clear existing intervals
        Object.values(this.intervals).forEach(interval => clearInterval(interval));
        this.intervals = {};

        this.events.forEach(event => {
            this.updateCountdown(event);
            this.intervals[event._id] = setInterval(() => {
                this.updateCountdown(event);
            }, 1000);
        });
    }

    updateCountdown(event) {
        const now = new Date().getTime();
        const eventTime = new Date(event.date).getTime();
        const difference = eventTime - now;
        
        const countdownElement = document.getElementById(`countdown-${event._id}`);
        const eventCard = document.querySelector(`[data-id="${event._id}"]`);
        
        if (difference > 0) {
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            countdownElement.innerHTML = `
                <div class="time-unit">
                    <span class="time-value">${days}</span>
                    <div class="time-label">Days</div>
                </div>
                <div class="time-unit">
                    <span class="time-value">${hours}</span>
                    <div class="time-label">Hours</div>
                </div>
                <div class="time-unit">
                    <span class="time-value">${minutes}</span>
                    <div class="time-label">Minutes</div>
                </div>
                <div class="time-unit">
                    <span class="time-value">${seconds}</span>
                    <div class="time-label">Seconds</div>
                </div>
            `;
            eventCard.classList.remove('event-passed');
        } else {
            countdownElement.innerHTML = `
                <div class="time-unit">
                    <span class="time-value">🎉</span>
                    <div class="time-label">Event Passed!</div>
                </div>
            `;
            eventCard.classList.add('event-passed');
        }
    }

    async deleteEvent(eventId) {
        try {
            const response = await fetch(`/api/events/${eventId}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                await this.loadEvents();
                this.startCountdowns();
            }
        } catch (error) {
            console.error('Failed to delete event:', error);
        }
    }
}

// Initialize the timer when the page loads
const timer = new CountdownTimer();
