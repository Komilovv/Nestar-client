import useDeviceDetect from "@/libs/hooks/useDeviceDetect";
import React, { useState } from "react";
import { NextPage } from "next";
import { Box, Button, Pagination, Stack, Typography } from "@mui/material";
import PropertyCard from "../../libs/components/property/PropertyCard";
import withLayoutBasic from "../../libs/components/layout/LayoutBasic";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import Filter from "@/libs/components/property/Filter";

// Sample data until the page loads real properties from the backend
const sampleProperties: any[] = [1, 2, 3, 4, 5, 6].map((number) => ({
  _id: String(number),
  propertyTitle: `Property ${number}`,
  propertyAddress: "Sample address",
  propertyLocation: "SEOUL",
  propertyImages: [],
  propertyPrice: 100000,
  propertyRank: 0,
  propertyBeds: 2,
  propertyRooms: 3,
  propertySquare: 75,
  propertyRent: true,
  propertyBarter: false,
  propertyViews: 0,
  propertyLikes: 0,
}));

const initialInput: any = {
  page: 1,
  limit: 9,
  sort: "createdAt",
  direction: "DESC",
  search: {
    squaresRange: { start: 0, end: 500 },
    pricesRange: { start: 0, end: 2000000 },
  },
};

const PropertyList: NextPage = () => {
  const device = useDeviceDetect();
  const [properties, setProperties] = useState<any[]>(sampleProperties);
  const [searchFilter, setSearchFilter] = useState<any>(initialInput);

  const likePropertyHandler = () => {
    // TODO: connect to the backend
  };


  if (device === "mobile") {
    return <Stack>PROPERTY LIST MOBILE</Stack>;
  } else {
    return (
      <div id={"property-list-page"} style={{ position: "relative" }}>
        <Stack className={"container"}>
          <Box className={"right"}>
            <span>Sort by</span>
            <div>
              <Button endIcon={<KeyboardArrowDownRoundedIcon />}>New</Button>
            </div>
          </Box>
          <Stack className={"property-page"}>
            <Stack className={"filter-config"}>
              <Filter
                searchFilter={searchFilter}
                setSearchFilter={setSearchFilter}
                initialInput={initialInput}
              />
            </Stack>
            <Stack className={"main-config"}>
              <Stack className={"list-config"}>
                {properties.map((property) => (
                  <PropertyCard
                    key={property._id}
                    property={property}
                    likePropertyHandler={likePropertyHandler}
                  />
                ))}
              </Stack>
              <Stack className={"pagination-config"}>
                <Stack className={"pagination-box"}>
                  <Pagination page={1} count={5} shape="circular" color="primary" />
                </Stack>
                <Stack className={"total-result"}>
                  <Typography>Total {properties.length} properties available</Typography>
                </Stack>
              </Stack>
            </Stack>
          </Stack>
        </Stack>
      </div>
    );
  }
};

export default withLayoutBasic(PropertyList);
