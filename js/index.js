var contactModal = document.getElementById("contact-modal");
var modalForm = document.getElementById("modal-form");
var closeBtn = document.getElementById("closeBtn");
var cancelBtn = document.getElementById("cancel-btn");

var contactName = document.getElementById("contactName");
var contactPhone = document.getElementById("contactPhone");
var contactEmail = document.getElementById("contactEmail");
var contactAddress = document.getElementById("contactAddress");

var group = document.getElementById("group");
var notes = document.getElementById("notes");

var contactFavorite = document.getElementById("contactFavorite");
var contactEmergency = document.getElementById("contactEmergency");

var contactId = document.getElementById("contactId");

var searchInput = document.getElementById("search");

var contacts = [];

var currentEditId = null;

if (localStorage.getItem("contacts") !== null) {
  contacts = JSON.parse(localStorage.getItem("contacts"));
}

displayContacts(contacts);
updateCounters();
displayFavorites();
displayEmergency();

function addContact() {
  currentEditId = null;

  modalForm.reset();

  contactId.value = "";

  document.querySelector(".add-modal").innerHTML = "Add New Contact";

  document.querySelector("#save-btn").innerHTML =
    '<i class="fa-solid fa-check"></i> Save Contact';

  contactModal.classList.remove("d-none");
}

function closeModal() {
  contactModal.classList.add("d-none");

  modalForm.reset();

  contactId.value = "";

  currentEditId = null;
}

closeBtn.addEventListener("click", closeModal);

cancelBtn.addEventListener("click", closeModal);

modalForm.addEventListener("submit", function (e) {
  e.preventDefault();

  if (!validateForm()) {
    return;
  }

  var newContact = {
    id: contactId.value || Date.now().toString(),

    name: contactName.value.trim(),

    phone: contactPhone.value.trim(),

    email: contactEmail.value.trim(),

    address: contactAddress.value.trim(),

    group: group.value,

    notes: notes.value.trim(),

    favorite: contactFavorite.checked,

    emergency: contactEmergency.checked,
  };

  if (currentEditId !== null) {
    var index = contacts.findIndex(function (contact) {
      return contact.id === currentEditId;
    });

    if (index !== -1) {
      contacts[index] = newContact;

      localStorage.setItem("contacts", JSON.stringify(contacts));

      displayContacts(contacts);
      updateCounters();
      displayFavorites();
      displayEmergency();

      closeModal();

      Swal.fire({
        icon: "success",
        title: "Contact Updated!",
        text: "Contact has been updated successfully.",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  } else {
    contacts.push(newContact);

    localStorage.setItem("contacts", JSON.stringify(contacts));

    displayContacts(contacts);
    updateCounters();
    displayFavorites();
    displayEmergency();

    closeModal();

    Swal.fire({
      icon: "success",
      title: "Contact Added!",
      text: "Contact has been added successfully.",
      timer: 1500,
      showConfirmButton: false,
    });
  }
});

function validateForm() {
  var nameRegex = /^[A-Za-z\u0600-\u06FF\s]{2,50}$/;

  var phoneRegex = /^(010|011|012|015)[0-9]{8}$/;

  var emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!nameRegex.test(contactName.value.trim())) {
    Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Name should contain only letters and spaces (2-50 characters).",
    });

    contactName.focus();

    return false;
  }

  if (!phoneRegex.test(contactPhone.value.trim())) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone",
      text: "Please enter a valid Egyptian phone number.",
    });

    contactPhone.focus();

    return false;
  }

  if (
    contactEmail.value.trim() !== "" &&
    !emailRegex.test(contactEmail.value.trim())
  ) {
    Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "Please enter a valid email address.",
    });

    contactEmail.focus();

    return false;
  }

  return true;
}

function displayContacts(list) {
  var contactContainer = document.querySelector(".contact .container-fluid");

  var oldCards = contactContainer.querySelectorAll(".contact-card");

  oldCards.forEach(function (card) {
    card.remove();
  });

  // Remove old No Contact message
  var oldEmptyMessage = contactContainer.querySelector(".empty-message");

  if (oldEmptyMessage) {
    oldEmptyMessage.remove();
  }

  if (list.length === 0) {
    var emptyMessage = document.createElement("div");

    emptyMessage.className =
      "empty-message d-flex justify-content-center align-items-center flex-column p-5";

    emptyMessage.innerHTML = `
            <div class="backcard p-4 rounded-4 mb-3">
                <i class="fa-solid fa-address-book fs-3 text-sec opacity-25"></i>
            </div>

            <p class="found mb-0">No contacts found</p>

            <p class="click text-sec">
                Click "Add Contact" to get started
            </p>
        `;

    contactContainer.appendChild(emptyMessage);

    return;
  }

  list.forEach(function (contact) {
    var card = document.createElement("div");

    card.className = "card contact-card border-0 mb-4";

    var initials = getInitials(contact.name);

    card.innerHTML = `

            <div class="card-body">

                <div class="d-flex justify-content-start align-items-start">

                    <!-- Avatar -->
                    <div class="avatar me-3">
                        ${initials}
                    </div>


                    <!-- Contact Info -->
                    <div class="flex-grow-1">

                        <h2 class="fw-bold mb-3 fs-6">
                            ${contact.name}
                        </h2>


                        <div class="d-flex align-items-center mb-3">

                            <div class="icon-box phone me-3">
                                <i class="fa-solid fa-phone"></i>
                            </div>

                            <span class="info-text">
                                ${contact.phone}
                            </span>

                        </div>


                        ${
                          contact.email
                            ? `
                            <div class="d-flex align-items-center mb-3">

                                <div class="icon-box email me-3">
                                    <i class="fa-solid fa-envelope"></i>
                                </div>

                                <span class="info-text">
                                    ${contact.email}
                                </span>

                            </div>
                            `
                            : ""
                        }


                        ${
                          contact.address
                            ? `
                            <div class="d-flex align-items-center">

                                <div class="icon-box address me-3">
                                    <i class="fa-solid fa-location-dot"></i>
                                </div>

                                <span class="info-text text-uppercase">
                                    ${contact.address}
                                </span>

                            </div>
                            `
                            : ""
                        }

                    </div>

                </div>

            </div>


            <!-- Footer -->

            <div class="card-footer bg-white py-3">

                <div class="d-flex justify-content-between align-items-center">

                    <div>

                        <!-- Call -->
                        <a
                            href="tel:${contact.phone}"
                            class="btn action-btn call"
                        >
                            <i class="fa-solid fa-phone"></i>
                        </a>


                        <!-- Email -->
                        ${
                          contact.email
                            ? `
                                <a
                                    href="mailto:${contact.email}"
                                    class="btn action-btn mail"
                                >
                                    <i class="fa-solid fa-envelope"></i>
                                </a>
                                `
                            : ""
                        }

                    </div>


                    <div>

                        <!-- Favorite -->
                        <button
                            class="btn icon-btn"
                            onclick="toggleFavorite('${contact.id}')"
                            title="Favorite"
                        >

                            <i
                                class="${
                                  contact.favorite ? "fa-solid" : "fa-regular"
                                } fa-star ${
                                  contact.favorite ? "text-warning" : ""
                                }"
                            ></i>

                        </button>


                        <!-- Emergency -->
                        <button
                            class="btn icon-btn"
                            onclick="toggleEmergency('${contact.id}')"
                            title="Emergency"
                        >

                            <i
                                class="fa-solid fa-heart-pulse ${
                                  contact.emergency ? "text-danger" : ""
                                }"
                            ></i>

                        </button>


                        <!-- Edit -->
                        <button
                            class="btn icon-btn"
                            onclick="editContact('${contact.id}')"
                            title="Edit"
                        >

                            <i class="fa-solid fa-pen"></i>

                        </button>


                        <!-- Delete -->
                        <button
                            class="btn icon-btn"
                            onclick="deleteContact('${contact.id}')"
                            title="Delete"
                        >

                            <i class="fa-solid fa-trash"></i>

                        </button>

                    </div>

                </div>

            </div>
        `;

    contactContainer.appendChild(card);
  });
}

function getInitials(name) {
  var words = name.trim().split(" ");

  if (words.length === 1) {
    return words[0].substring(0, 2).toUpperCase();
  }

  return (words[0].charAt(0) + words[words.length - 1].charAt(0)).toUpperCase();
}

function deleteContact(id) {
  var contact = contacts.find(function (item) {
    return item.id === id;
  });

  if (!contact) {
    return;
  }

  Swal.fire({
    title: "Are you sure?",
    text: `Do you really want to delete ${contact.name}?`,
    icon: "warning",

    showCancelButton: true,

    confirmButtonColor: "#d33",

    cancelButtonColor: "#3085d6",

    confirmButtonText: "Yes, delete it!",

    cancelButtonText: "Cancel",
  }).then(function (result) {
    if (result.isConfirmed) {
      contacts = contacts.filter(function (item) {
        return item.id !== id;
      });

      localStorage.setItem("contacts", JSON.stringify(contacts));

      displayContacts(contacts);

      updateCounters();

      displayFavorites();

      displayEmergency();

      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Contact has been deleted.",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  });
}

function editContact(id) {
  var contact = contacts.find(function (item) {
    return item.id === id;
  });

  if (!contact) {
    return;
  }

  currentEditId = id;

  contactName.value = contact.name;

  contactPhone.value = contact.phone;

  contactEmail.value = contact.email;

  contactAddress.value = contact.address;

  group.value = contact.group;

  notes.value = contact.notes;

  contactFavorite.checked = contact.favorite;

  contactEmergency.checked = contact.emergency;

  contactId.value = contact.id;

  document.querySelector(".add-modal").innerHTML = "Update Contact";

  document.querySelector("#save-btn").innerHTML =
    '<i class="fa-solid fa-check"></i> Update Contact';

  contactModal.classList.remove("d-none");
}

function toggleFavorite(id) {
  var contact = contacts.find(function (item) {
    return item.id === id;
  });

  if (!contact) {
    return;
  }

  contact.favorite = !contact.favorite;

  localStorage.setItem("contacts", JSON.stringify(contacts));

  displayContacts(getFilteredContacts());

  updateCounters();

  displayFavorites();

  Swal.fire({
    icon: "success",

    title: contact.favorite ? "Added to Favorites" : "Removed from Favorites",

    timer: 1000,

    showConfirmButton: false,
  });
}

function toggleEmergency(id) {
  var contact = contacts.find(function (item) {
    return item.id === id;
  });

  if (!contact) {
    return;
  }

  contact.emergency = !contact.emergency;

  localStorage.setItem("contacts", JSON.stringify(contacts));

  displayContacts(getFilteredContacts());

  updateCounters();

  displayEmergency();

  Swal.fire({
    icon: "success",

    title: contact.emergency ? "Added to Emergency" : "Removed from Emergency",

    timer: 1000,

    showConfirmButton: false,
  });
}

searchInput.addEventListener("input", function () {
  var searchValue = searchInput.value.trim().toLowerCase();

  var filteredContacts = contacts.filter(function (contact) {
    return (
      contact.name.toLowerCase().includes(searchValue) ||
      contact.phone.toLowerCase().includes(searchValue) ||
      contact.email.toLowerCase().includes(searchValue)
    );
  });

  displayContacts(filteredContacts);
});

function getFilteredContacts() {
  var searchValue = searchInput.value.trim().toLowerCase();

  if (searchValue === "") {
    return contacts;
  }

  return contacts.filter(function (contact) {
    return (
      contact.name.toLowerCase().includes(searchValue) ||
      contact.phone.toLowerCase().includes(searchValue) ||
      contact.email.toLowerCase().includes(searchValue)
    );
  });
}

function updateCounters() {
  var cards = document.querySelectorAll(".cards .card");

  if (cards.length < 3) {
    return;
  }

  // Total
  cards[0].querySelector(".fs-3").innerHTML = contacts.length;

  // Favorite
  var favoriteCount = contacts.filter(function (contact) {
    return contact.favorite;
  }).length;

  cards[1].querySelector(".fs-3").innerHTML = favoriteCount;

  // Emergency
  var emergencyCount = contacts.filter(function (contact) {
    return contact.emergency;
  }).length;

  cards[2].querySelector(".fs-3").innerHTML = emergencyCount;

  // Update text
  var manageText = document.querySelector(".manage");

  if (manageText) {
    manageText.innerHTML = `Manage and organize your ${contacts.length} contacts`;
  }
}

function displayFavorites() {
  var favoriteContainer = document.querySelector(".favorites .container-fluid");

  if (!favoriteContainer) {
    return;
  }

  var favoriteCard = favoriteContainer.querySelector(".favor-card");

  if (!favoriteCard) {
    return;
  }

  var favoriteContacts = contacts.filter(function (contact) {
    return contact.favorite;
  });

  var content = favoriteCard.querySelector(".card-color-1").nextElementSibling;

  if (favoriteContacts.length === 0) {
    content.innerHTML = `
            <div class="py-5 d-flex justify-content-center align-items-center">
                <p class="text-sec">No favorites yet</p>
            </div>
        `;

    return;
  }

  content.innerHTML = `
        <div class="p-3">

            ${favoriteContacts
              .map(function (contact) {
                return `
                        <div class="d-flex justify-content-between align-items-center mb-3">

                            <div class="d-flex align-items-center">

                                <div class="avatar me-3">
                                    ${getInitials(contact.name)}
                                </div>

                                <div>
                                    <h6 class="mb-1 fw-bold">
                                        ${contact.name}
                                    </h6>

                                    <small class="text-sec">
                                        ${contact.phone}
                                    </small>
                                </div>

                            </div>

                            <a
                                href="tel:${contact.phone}"
                                class="btn action-btn call"
                            >
                                <i class="fa-solid fa-phone"></i>
                            </a>

                        </div>
                    `;
              })
              .join("")}

        </div>
    `;
}

function displayEmergency() {
  var favoriteContainer = document.querySelector(".favorites .container-fluid");

  if (!favoriteContainer) {
    return;
  }

  var cards = favoriteContainer.querySelectorAll(".favor-card");

  if (cards.length < 2) {
    return;
  }

  var emergencyCard = cards[1];

  var content = emergencyCard.querySelector(".card-color-2").nextElementSibling;

  var emergencyContacts = contacts.filter(function (contact) {
    return contact.emergency;
  });

  if (emergencyContacts.length === 0) {
    content.innerHTML = `
            <div class="py-5 d-flex justify-content-center align-items-center">
                <p class="text-sec">No emergency contacts</p>
            </div>
        `;

    return;
  }

  content.innerHTML = `
        <div class="p-3">

            ${emergencyContacts
              .map(function (contact) {
                return `
                        <div class="d-flex justify-content-between align-items-center mb-3">

                            <div class="d-flex align-items-center">

                                <div class="avatar me-3">
                                    ${getInitials(contact.name)}
                                </div>

                                <div>
                                    <h6 class="mb-1 fw-bold">
                                        ${contact.name}
                                    </h6>

                                    <small class="text-sec">
                                        ${contact.phone}
                                    </small>
                                </div>

                            </div>

                            <a
                                href="tel:${contact.phone}"
                                class="btn action-btn call"
                            >
                                <i class="fa-solid fa-phone"></i>
                            </a>

                        </div>
                    `;
              })
              .join("")}

        </div>
    `;
}
