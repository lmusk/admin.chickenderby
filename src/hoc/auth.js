import React, { Component } from "react";
import { connect } from "react-redux";
import { auth } from "../actions/user";

export default function (ComposedClass, reload, isAdminAccess = true) {
  class AuthenticationCheck extends Component {
    state = {
      loading: true
    };

    constructor(props) {
      super(props);
      this.props.dispatch(auth());
    }

    componentWillReceiveProps(nextProps) {
      this.setState({ loading: false });

      if (!nextProps.user.login.isAuth) {
        if (reload) {
          this.props.history.push("/login");
        }
      } else {
        if (reload === false || (isAdminAccess && !nextProps.user?.login?.roles?.includes('admin'))) {
          this.props.history.push("/get-races");
        }
      }
    }

    render() {
      if (this.state.loading) {
        return <div className="loader">Loading...</div>;
      }

      return <ComposedClass {...this.props} user={this.props.user} />;
    }
  }
  function mapStateToProps(state) {
    return {
      user: state.user
    };
  }

  return connect(mapStateToProps)(AuthenticationCheck);
}
