export default {
  id: 'covid-testing',
  type: 'http-get',
  dependent: 'none',
  resettable: false,
  url: 'https://api-prod.phila.gov/databridge-api/v1/get',
  options: {
    params: {
      table: 'black_male_engagement_resources',
      // the ArcGIS public view only showed rows marked public
      where: "public_yn = 'Y'",
      // set from .env.local for local dev and from a GitHub secret in the deploy workflows
      client_id: import.meta.env.VITE_GATEWAY_CLIENT_ID,
    },
    // the gateway nests the features one level down; pinboard reads them from data.features
    success: function(data) {
      data.features = data.data.features;
    },
  },
};
