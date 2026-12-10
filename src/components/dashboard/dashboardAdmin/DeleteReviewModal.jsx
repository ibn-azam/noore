"use client";

import React from "react";
import { AlertDialog, Button } from "@heroui/react";
import { Trash2 } from "lucide-react";

function DeleteReviewModal({
  isOpen,
  onOpenChange,
  onConfirm,
  isDeleting,
  error,
  userName,
  productName,
}) {
  return (
    <AlertDialog>
      <AlertDialog.Backdrop
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        variant="blur"
      >
        <AlertDialog.Container placement="center">
          <AlertDialog.Dialog className="rounded-[24px] border border-[#E8E1D6] bg-white shadow-[0_30px_70px_rgba(37,34,31,0.25)] ring-1 ring-black/5">
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger">
                <Trash2 size={22} />
              </AlertDialog.Icon>

              <AlertDialog.Heading className="font-heading text-2xl text-[#25221F]">
                Delete Review?
              </AlertDialog.Heading>
            </AlertDialog.Header>

            <AlertDialog.Body>
              <p className="text-sm leading-6 text-[#77716A]">
                Are you sure you want to delete this review
                {userName && (
                  <>
                    {" "}
                    by{" "}
                    <span className="font-semibold text-[#25221F]">
                      {userName}
                    </span>
                  </>
                )}
                {productName && (
                  <>
                    {" "}
                    for{" "}
                    <span className="font-semibold text-[#25221F]">
                      {productName}
                    </span>
                  </>
                )}
                ? This action cannot be undone.
              </p>

              {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
            </AlertDialog.Body>

            <AlertDialog.Footer>
              <Button
                slot="close"
                variant="outline"
                isDisabled={isDeleting}
                className="rounded-full px-5 py-3.5 text-xs font-bold uppercase tracking-[0.15em] shadow-sm transition-all duration-300 hover:-translate-y-0.5"
              >
                Cancel
              </Button>

              <Button
                onPress={onConfirm}
                isDisabled={isDeleting}
                className="rounded-full bg-red-600 px-5 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-white shadow-lg shadow-red-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-700 disabled:opacity-60"
              >
                {isDeleting ? "Deleting..." : "Delete Review"}
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
}

export default DeleteReviewModal;
