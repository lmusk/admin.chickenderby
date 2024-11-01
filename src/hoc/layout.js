import React from "react";
import PageHeader from "../components/header/header";
import PageSidebar from "../components/sidebar/sidebar";

import gitInfo from "../generatedGitInfo.json";

import { Layout } from "antd";
 
const { Footer } = Layout;

class PageLayout extends React.Component {
  render() {
    return (
      <>
          <>
            <PageHeader />
            <Layout>
              <PageSidebar />
              <Layout>
                {this.props.children}
                <Footer style={{ textAlign: "center" }}>
                  Copyright Ⓒ { new Date().getFullYear() }. All rights reserved by Chickenderby.
                  <div className="git-info">{gitInfo.gitBranch} / {gitInfo.gitCommitHash}</div>
                </Footer>
              </Layout>
            </Layout>
          </>
      </>
    );
  }
}

export default PageLayout;
