import Button from "../../ui/Button";
import Modal from "../../ui/Modal";
import CreateCabinForm from "./CreateCabinForm";

export default function AddCabin() {
  return (
    <div>
      <Modal>
        <Modal.Open opens="cabin-form">
          <Button>Add new cabin</Button>
        </Modal.Open>
        <Modal.Window name="cabin-form">
          <CreateCabinForm />
        </Modal.Window>
      </Modal>
    </div>
  );
}

// export default function AddCabin() {
//   return (
//     <>
//       <Modal>
//         <Modal.Open opens="cabin-form">
//           <Button>Add new cabin</Button>
//         </Modal.Open>
//         <Modal.Window name="cabin-form">
//           <CreateCabinForm />
//         </Modal.Window>
//       </Modal>
//       <Modal>
//         <Modal.Open opens="table">
//           <Button>Show table</Button>
//         </Modal.Open>
//         <Modal.Window name="table">
//           <CabinTable />
//         </Modal.Window>
//       </Modal>
//     </>
//   );
// }

// export default function AddCabin() {
//   //shouldn't be its task - it should be the modal's task to open and close itself hence making a component
//   //that is a button to open the modal
//   const [isOpenModal, setIsOpenModal] = React.useState(false);

//   return (
//     <div>
//       <Button onClick={() => setIsOpenModal((open) => !open)}>
//         Add new cabin
//       </Button>
//       {isOpenModal && (
//         <Modal onClose={() => setIsOpenModal(false)}>
//           <CreateCabinForm onCloseModal={() => setIsOpenModal(false)} />
//         </Modal>
//       )}
//     </div>
//   );
// }
