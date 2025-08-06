import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Error from "next/error";
import useSWR from "swr";
import { Row, Col, Card } from "react-bootstrap";
import Pagination from "react-bootstrap/Pagination";
import ArtworkCard from "../../components/ArtworkCard";
import validObjectIDList from "@/public/data/validObjectIDList.json";

const PER_PAGE = 12;

export default function ArtworkCardPage() {
  const router = useRouter();
  let finalQuery = router.asPath.split("?")[1];

  const [artworkList, setArtworkList] = useState();
  const [page, setPage] = useState(1);

  const { data, error } = useSWR(
    `https://collectionapi.metmuseum.org/public/collection/v1/search?${finalQuery}`
  );

  function previousPage() {
    if (page > 1) {
      setPage(page - 1);
    }
  }

  function nextPage() {
    if (page < artworkList.length) {
      setPage(page + 1);
    }
  }

  useEffect(() => {
    if (data?.objectIDs?.length > 0) {
      let filteredResults = validObjectIDList.objectIDs.filter((x) =>
        data.objectIDs?.includes(x)
      );

      const results = [];

      for (let i = 0; i < filteredResults.length; i += PER_PAGE) {
        const chunk = filteredResults.slice(i, i + PER_PAGE);
        results.push(chunk);
      }

      setArtworkList(results);
    }

    setPage(1);
  }, [data]);

  if (!data && !error) return <div>Loading...</div>;

  if (error) return <Error statusCode={404} />;

  if (!artworkList) return null;

  if (artworkList) {
    return (
      <>
        <Row className="gy-4">
          {artworkList.length > 0 ? (
            artworkList[page - 1].map((objectID) => (
              <Col lg={3} key={objectID}>
                <ArtworkCard objectID={objectID} />
              </Col>
            ))
          ) : (
            <Card style={{ width: "18rem" }}>
              <Card.Body>
                <Card.Title>Nothing Here</Card.Title>
                <Card.Text>Try searching for something else.</Card.Text>
              </Card.Body>
            </Card>
          )}
        </Row>
        {artworkList.length > 0 && (
          <Row>
            <Col>
              <Pagination>
                <Pagination.Prev onClick={previousPage} />
                <Pagination.Item>{page}</Pagination.Item>
                <Pagination.Next onClick={nextPage} />
              </Pagination>
            </Col>
          </Row>
        )}
      </>
    );
  }
}
