import useSWR from "swr";
import Error from "next/error";
import { Card, Button } from "react-bootstrap";
import Link from "next/link";
import { useAtom } from "jotai";
import { favouritesAtom } from "../store";
import { useState, useEffect } from "react";
import { addToFavourites, removeFromFavourites } from "@/lib/userData";

export default function ArtworkCardDetail({ objectID }) {
  const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);
  const [showAdded, setShowAdded] = useState(false);

  const { data, error } = useSWR(
    objectID
      ? `https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectID}`
      : null
  );

  async function favouritesClicked() {
    if (showAdded) {
      // remove from favourites
      setFavouritesList(await removeFromFavourites(objectID));
    } else {
      // add to favourites
      setFavouritesList(await addToFavourites(objectID));
    }
  }

  useEffect(() => {
    setShowAdded(favouritesList?.includes(objectID));
  }, [favouritesList]);

  if (error) return <Error statusCode={404} />;
  if (!data) return <div>Null</div>;

  if (data) {
    return (
      <Card>
        {data.primaryImage && (
          <Card.Img
            variant="top"
            src={
              data.primaryImage
                ? data.primaryImage
                : "https://via.placeholder.com/375x375.png?text=[+Not+Available+]"
            }
          />
        )}

        <Card.Body>
          <Card.Title>{data.title ? data.title : "N/A"}</Card.Title>
          <Card.Text>
            Date: {data.objectDate ? data.objectDate : "N/A"}
            <br />
            Classification: {data.classification ? data.classification : "N/A"}
            <br />
            Medium: {data.medium ? data.medium : "N/A"}
            <br />
            <br />
            Artist:{" "}
            {data.artistDisplayName ? (
              <>
                {data.artistDisplayName} (
                <a
                  href={data.artistWikidata_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  wiki
                </a>
                )
              </>
            ) : (
              "N/A"
            )}
            <br />
            Credit Line: {data.creditLine ? data.creditLine : "N/A"}
            <br />
            Dimensions: {data.dimensions ? data.dimensions : "N/A"}
            <br />
            <Button
              variant={showAdded ? "primary" : "outline-primary"}
              onClick={favouritesClicked}
              className="mt-2"
            >
              {showAdded ? "+ Favourite (added)" : "+ Favourite"}
            </Button>
          </Card.Text>
          <Link href={`/artwork/${data.objectID}`} passHref legacyBehavior>
            <Button variant="primary">ID: {data.objectID}</Button>
          </Link>
        </Card.Body>
      </Card>
    );
  }
}
