const { getToken } = require("./authenticate");

export async function addToFavourites(id) {
  const token = getToken();
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/favourites/${id}`,
    {
      method: "PUT",
      headers: {
        "content-type": "application/json",
        Authorization: `JWT ${token}`,
      },
    }
  );

  if (res.status === 200) {
    return res.json();
  } else {
    throw new Error("Failed to add to favourites");
  }
}

export async function removeFromFavourites(id) {
  const token = getToken();
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/favourites/${id}`,
    {
      method: "DELETE",
      headers: {
        "content-type": "application/json",
        Authorization: `JWT ${token}`,
      },
    }
  );

  if (res.status === 200) {
    return res.json();
  } else {
    throw new Error("Failed to remove from favourites");
  }
}

export async function getFavourites() {
  const token = getToken();
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/favourites`, {
    headers: {
      "content-type": "application/json",
      Authorization: `JWT ${token}`,
    },
  });

  if (res.status === 200) {
    return res.json();
  } else {
    throw new Error("Failed to fetch favourites");
  }
}

export async function addToHistory(id) {
  const token = getToken();
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/history/${id}`, {
    method: "PUT",
    headers: {
      "content-type": "application/json",
      Authorization: `JWT ${token}`,
    },
  });

  if (res.status === 200) {
    return res.json();
  } else {
    throw new Error("Failed to add to history");
  }
}

export async function removeFromHistory(id) {
  const token = getToken();
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/history/${id}`, {
    method: "DELETE",
    headers: {
      "content-type": "application/json",
      Authorization: `JWT ${token}`,
    },
  });

  if (res.status === 200) {
    return res.json();
  } else {
    throw new Error("Failed to remove from history");
  }
}

export async function getHistory() {
  const token = getToken();
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/history`, {
    headers: {
      "content-type": "application/json",
      Authorization: `JWT ${token}`,
    },
  });

  if (res.status === 200) {
    return res.json();
  } else {
    throw new Error("Failed to fetch history");
  }
}
