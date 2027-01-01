
import { useState } from "react";
import {
  Users,
  UserCheck,
  UserX,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  RefreshCw,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { loadUsers } from "@services/api/admin/admin";
import "@assets/css/admindashboard/admin_userlist.css";

function UsersList() {
  const [page, setPage] = useState(1);
  const limit = 10;

  const navigate = useNavigate();

  const {
    data: users,
    isPending,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["users-list", page],
    queryFn: () => loadUsers(page),
    keepPreviousData: true,
  });

  const userList = users?.results ?? [];
  const totalPages = Math.ceil((users?.count ?? 0) / limit);

  const activeCount = userList.filter(
    (user) => user.is_active
  ).length;

  const inactiveCount = userList.length - activeCount;

  const openUser = (user) => {
    navigate(`/admindashboard/users/${user.id}`, {
      state: user,
    });
  };

  const getInitial = (email) => {
    return email?.charAt(0)?.toUpperCase() || "U";
  };

  if (isPending) {
    return (
      <main className="users-workspace">
        <header className="users-page-heading">
          <div>
            <span className="users-eyebrow">CUSTOMER MANAGEMENT</span>
            <h1>Customers</h1>
            <p>Manage customer accounts and information.</p>
          </div>
        </header>

        <div className="users-loading">
          <div className="users-loading-heading" />
          {[1, 2, 3, 4].map((item) => (
            <div className="users-loading-row" key={item} />
          ))}
        </div>
      </main>
    );
  }

  if (isError) {
    return (
      <main className="users-workspace">
        <header className="users-page-heading">
          <div>
            <span className="users-eyebrow">CUSTOMER MANAGEMENT</span>
            <h1>Customers</h1>
            <p>Manage customer accounts and information.</p>
          </div>
        </header>

        <div className="users-feedback">
          <AlertCircle size={26} />
          <h3>Unable to load customers</h3>
          <p>
            We couldn't retrieve customer information.
            Please check your connection and try again.
          </p>
          <button onClick={() => refetch()}>
            <RefreshCw size={15} />
            Try again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="users-workspace">

      {/* Page heading */}
      <header className="users-page-heading">
        <div>
          <span className="users-eyebrow">
            CUSTOMER MANAGEMENT
          </span>

          <h1>Customers</h1>

          <p>
            Manage your customer accounts and keep track of their information.
          </p>
        </div>

        <div className="users-heading-meta">
          <Users size={17} />
          <span>Customer directory</span>
        </div>
      </header>

      {/* Overview cards */}
      <section className="users-overview">

        <div className="users-overview-card">
          <div className="users-overview-icon">
            <Users size={19} />
          </div>

          <div>
            <span>Total customers</span>
            <strong>{users?.count ?? 0}</strong>
            <small>Registered accounts</small>
          </div>
        </div>

        <div className="users-overview-card">
          <div className="users-overview-icon active">
            <UserCheck size={19} />
          </div>

          <div>
            <span>Active accounts</span>
            <strong>{activeCount}</strong>
            <small>On this page</small>
          </div>
        </div>

        <div className="users-overview-card">
          <div className="users-overview-icon inactive">
            <UserX size={19} />
          </div>

          <div>
            <span>Inactive accounts</span>
            <strong>{inactiveCount}</strong>
            <small>On this page</small>
          </div>
        </div>

      </section>

      {/* Customer directory */}
      <section className="users-directory">

        <div className="users-directory-heading">
          <div>
            <span className="users-eyebrow">ACCOUNT DIRECTORY</span>
            <h2>All customers</h2>
            <p>Customer profiles and account information.</p>
          </div>

          <span className="users-page-indicator">
            Page {page} of {Math.max(totalPages, 1)}
          </span>
        </div>

        {userList.length === 0 ? (
          <div className="users-feedback users-empty">
            <Users size={27} />
            <h3>No customers found</h3>
            <p>There are no customer accounts on this page.</p>
          </div>
        ) : (
          <div className={`users-table-panel ${isFetching ? "is-fetching" : ""}`}>

            <div className="users-table-wrapper">
              <table className="users-table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Contact information</th>
                    <th>Address</th>
                    <th>Account status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {userList.map((user) => {
                    const email = user.email || "No email available";
                    const username = email.includes("@")
                      ? email.split("@")[0]
                      : email;

                    return (
                      <tr key={user.id}>

                        {/* Customer */}
                        <td data-label="Customer">
                          <div className="users-customer">
                            <div className="users-customer-avatar">
                              {getInitial(user.email)}
                            </div>

                            <div className="users-customer-details">
                              <strong>{username}</strong>
                              <span>Customer #{user.id}</span>
                            </div>
                          </div>
                        </td>

                        {/* Contact */}
                        <td data-label="Contact information">
                          <div className="users-contact-details">
                            <span>
                              <Mail size={13} />
                              {email}
                            </span>

                            <span>
                              <Phone size={13} />
                              {user.contact || "Not provided"}
                            </span>
                          </div>
                        </td>

                        {/* Address */}
                        <td data-label="Address">
                          <div className="users-address">
                            <MapPin size={14} />
                            <span>
                              {user.address || "Address not provided"}
                            </span>
                          </div>
                        </td>

                        {/* Status */}
                        <td data-label="Account status">
                          <span
                            className={`users-status ${user.is_active ? "active" : "inactive"
                              }`}
                          >
                            <span className="users-status-dot" />
                            {user.is_active ? "Active" : "Inactive"}
                          </span>
                        </td>

                        {/* Action */}
                        <td data-label="Actions">
                          <button
                            className="users-view-btn"
                            onClick={() => openUser(user)}
                          >
                            View profile
                            <ArrowUpRight size={14} />
                          </button>
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 0 && (
          <footer className="users-pagination">
            <span>
              Showing {userList.length} of {users.count} customers
            </span>

            <div className="users-pagination-controls">
              <button
                disabled={page === 1 || isFetching}
                onClick={() => setPage((prev) => prev - 1)}
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              <span className="users-current-page">{page}</span>

              <button
                disabled={!users.next || isFetching}
                onClick={() => setPage((prev) => prev + 1)}
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          </footer>
        )}

      </section>
    </main>
  );
}

export default UsersList;
