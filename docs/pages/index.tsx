import type { NextPage } from 'next';
import Head from 'next/head';
import SwaggerUI from 'swagger-ui-react';
import 'swagger-ui-react/swagger-ui.css';

const Home: NextPage = () => {
  return (
    <>
      <Head>
        <title>JSONPlaceholder Clone API - Docs</title>
        <meta name="description" content="API documentation for JSONPlaceholder Clone" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <SwaggerUI url="/openapi.json" />
    </>
  );
};

export default Home;
