const mockBookings = new Map();

function getMockApiDelay() {
    return Math.floor(Math.random() * 601) + 600;
}

function shouldFailNextMockCall() {
    const errorSwitch = document.getElementById("simulate-server-error");
    const shouldFail = Boolean(errorSwitch && errorSwitch.checked);

    if (shouldFail) {
        errorSwitch.checked = false;
    }

    return shouldFail;
}

function waitForMockApi() {
    return new Promise((resolve) => {
        window.setTimeout(resolve, getMockApiDelay());
    });
}

function rejectIfServerErrorIsEnabled() {
    if (shouldFailNextMockCall()) {
        throw new Error("Server unavailable. Please try again.");
    }
}

function cloneValue(value) {
    return JSON.parse(JSON.stringify(value));
}

function createBookingCode() {
    const characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";

    for (let index = 0; index < 6; index += 1) {
        code += characters[Math.floor(Math.random() * characters.length)];
    }

    return code;
}

async function getTours() {
    await waitForMockApi();
    rejectIfServerErrorIsEnabled();
    return cloneValue(tourData);
}

async function bookTour(bookingData) {
    await waitForMockApi();
    rejectIfServerErrorIsEnabled();

    const bookingId = `HW-${Math.floor(10000 + Math.random() * 90000)}`;
    const booking = {
        ...cloneValue(bookingData),
        id: bookingId,
        code: createBookingCode(),
        status: "confirmed",
        createdAt: new Date().toISOString()
    };

    mockBookings.set(bookingId, booking);
    return cloneValue(booking);
}

async function getBooking(bookingId, email) {
    await waitForMockApi();
    rejectIfServerErrorIsEnabled();

    const booking = mockBookings.get(bookingId);

    if (!booking || booking.leadEmail.toLowerCase() !== email.toLowerCase()) {
        throw new Error("Booking not found.");
    }

    return cloneValue(booking);
}

async function cancelBooking(bookingId, email) {
    await waitForMockApi();
    rejectIfServerErrorIsEnabled();

    const booking = mockBookings.get(bookingId);

    if (!booking || booking.leadEmail.toLowerCase() !== email.toLowerCase()) {
        throw new Error("Booking not found.");
    }

    booking.status = "cancelled";
    booking.cancelledAt = new Date().toISOString();
    mockBookings.set(bookingId, booking);
    return cloneValue(booking);
}
