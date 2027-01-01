
import { useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Clock3,
  PackageCheck,
  AlertCircle,
  RefreshCw,
  Check,
  X,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { formatDateTime } from "@utils/date";
import {
  adminloadOrders,
  finalizeOrderAPI,
} from "@services/api/admin/admin.js";

import "@assets/css/admindashboard/admin_home.css";

function AdminHome() {
  const [page, setPage] = useState(1);

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    data: orderList,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["admin-recent-order", page],
    queryFn: () => adminloadOrders(page),
    keepPreviousData: true,
  });

  const finalizeOrder = useMutation({
    mutationFn: ({ order, status }) => {
      const payload = {
        order_id: order.id,
        items: order.order_items.map((item) => ({
          id: item.id,
          status,
        })),
      };

      return finalizeOrderAPI(payload);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin-recent-order"],
      });
    },
  });

  const orders = orderList?.results ?? [];

  const pendingCount = orders.filter(
    (order) => order.order_status?.toLowerCase() === "pending"
  ).length;

  const confirmedCount = orders.filter(
    (order) => order.order_status?.toLowerCase() === "confirmed"
  ).length;

  const formatCurrency = (value) =>
    `₹${Number(value || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const handleOrderAction = (order, status) => {
    finalizeOrder.mutate({ order, status });
  };

  const openOrder = (order) => {
    navigate(`order-detail/${order.id}`, {
      state: order,
    });
  };

  if (isLoading) {
    return (
      <div className="orders-workspace">
        <div className="orders-page-heading">
          <div>
            <span className="orders-eyebrow">COMMERCE / MANAGEMENT</span>
            <h1>Order management</h1>
            <p>Monitor purchases and manage order fulfilment.</p>
          </div>
        </div>

        <div className="orders-loading">
          <div className="orders-loading-heading" />
          {[1, 2, 3, 4].map((item) => (
            <div className="orders-loading-row" key={item} />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="orders-workspace">
        <div className="orders-page-heading">
          <div>
            <span className="orders-eyebrow">COMMERCE / MANAGEMENT</span>
            <h1>Order management</h1>
            <p>Monitor purchases and manage order fulfilment.</p>
          </div>
        </div>

        <div className="orders-feedback">
          <AlertCircle size={25} />
          <h3>Orders could not be loaded</h3>
          <p>
            We couldn't retrieve the order information.
            Check your connection and try again.
          </p>
          <button onClick={() => refetch()}>
            <RefreshCw size={15} />
            Retry request
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="orders-workspace">

      {/* Page heading */}
      <header className="orders-page-heading">
        <div>
          <span className="orders-eyebrow">
            COMMERCE / MANAGEMENT
          </span>

          <h1>Order management</h1>

          <p>
            Track customer purchases and manage fulfilment operations.
          </p>
        </div>

        <div className="orders-heading-meta">
          <span className="orders-live-indicator" />
          <span>Order overview</span>
        </div>
      </header>

      {/* Overview */}
      <section className="orders-overview">
        <div className="orders-overview-card">
          <div className="orders-overview-icon">
            <ShoppingBag size={19} />
          </div>

          <div>
            <span className="orders-overview-label">
              Orders displayed
            </span>
            <strong>{orders.length}</strong>
            <small>Current page</small>
          </div>
        </div>

        <div className="orders-overview-card">
          <div className="orders-overview-icon pending-icon">
            <Clock3 size={19} />
          </div>

          <div>
            <span className="orders-overview-label">
              Awaiting action
            </span>
            <strong>{pendingCount}</strong>
            <small>Pending on this page</small>
          </div>
        </div>

        <div className="orders-overview-card">
          <div className="orders-overview-icon confirmed-icon">
            <PackageCheck size={19} />
          </div>

          <div>
            <span className="orders-overview-label">
              Confirmed
            </span>
            <strong>{confirmedCount}</strong>
            <small>On this page</small>
          </div>
        </div>
      </section>

      {/* Order list */}
      <section className="orders-list-section">

        <div className="orders-list-heading">
          <div>
            <span className="orders-eyebrow">ORDER ACTIVITY</span>
            <h2>Recent orders</h2>
            <p>
              Review customer information and take action on orders.
            </p>
          </div>

          <span className="orders-page-count">
            Page {page}
          </span>
        </div>

        {orders.length === 0 ? (
          <div className="orders-feedback orders-empty">
            <ShoppingBag size={27} />
            <h3>No orders available</h3>
            <p>
              There are no orders on this page at the moment.
            </p>
          </div>
        ) : (
          <div className={`orders-list-panel ${isFetching ? "is-fetching" : ""}`}>

            {/* Desktop table */}
            <div className="orders-table-scroll">
              <table className="orders-table">
                <thead>
                  <tr>
                    <th>Order / Customer</th>
                    <th>Order value</th>
                    <th>Order status</th>
                    <th>Placed on</th>
                    <th>Manage</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order) => {
                    const email = order.user?.email || "Unknown customer";
                    const customerName = email.includes("@")
                      ? email.split("@")[0]
                      : email;

                    const status =
                      order.order_status?.toLowerCase() || "unknown";

                    const { date, time } = formatDateTime(
                      order.created_at
                    );

                    const isUpdating =
                      finalizeOrder.isPending &&
                      finalizeOrder.variables?.order?.id === order.id;

                    return (
                      <tr key={order.id}>

                        {/* Customer */}
                        <td data-label="Order / Customer">
                          <div className="orders-customer">
                            <div className="orders-customer-avatar">
                              {email.charAt(0).toUpperCase()}
                            </div>

                            <div className="orders-customer-info">
                              <strong>{customerName}</strong>
                              <span>{email}</span>
                              <small>Order #MC-{order.id}</small>
                            </div>
                          </div>
                        </td>

                        {/* Value */}
                        <td data-label="Order value">
                          <div className="orders-value">
                            <strong>{formatCurrency(order.total)}</strong>
                            <span>
                              {order.order_items?.length || 0} items
                            </span>
                          </div>
                        </td>

                        {/* Status */}
                        <td data-label="Order status">
                          <span className={`orders-status ${status}`}>
                            <span className="orders-status-dot" />
                            {status.replaceAll("_", " ")}
                          </span>
                        </td>

                        {/* Date */}
                        <td data-label="Placed on">
                          <div className="orders-date">
                            <strong>{date}</strong>
                            <span>{time}</span>
                          </div>
                        </td>

                        {/* Actions */}
                        <td data-label="Manage">
                          <div className="orders-actions">
                            {status === "pending" && (
                              <>
                                <button
                                  className="orders-action-confirm"
                                  disabled={isUpdating}
                                  onClick={() =>
                                    handleOrderAction(order, "confirmed")
                                  }
                                >
                                  <Check size={14} />
                                  Confirm
                                </button>

                                <button
                                  className="orders-action-cancel"
                                  disabled={isUpdating}
                                  onClick={() =>
                                    handleOrderAction(order, "cancelled")
                                  }
                                >
                                  <X size={14} />
                                  Cancel
                                </button>
                              </>
                            )}

                            <button
                              className="orders-action-view"
                              disabled={isUpdating}
                              onClick={() => openOrder(order)}
                            >
                              Details
                              <ArrowUpRight size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Mutation error */}
        {finalizeOrder.isError && (
          <div className="orders-error-message">
            <AlertCircle size={16} />
            The order could not be updated. Please try again.
          </div>
        )}

        {/* Pagination */}
        <footer className="orders-pagination">
          <span>
            Showing {orders.length} orders · Page {page}
          </span>

          <div className="orders-pagination-actions">
            <button
              disabled={page === 1 || isFetching}
              onClick={() => setPage((prev) => prev - 1)}
            >
              <ChevronLeft size={16} />
              Previous
            </button>

            <span className="orders-current-page">{page}</span>

            <button
              disabled={!orderList?.next || isFetching}
              onClick={() => setPage((prev) => prev + 1)}
            >
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        </footer>
      </section>
    </main>
  );
}

export default AdminHome;
