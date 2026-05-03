import { useEffect } from 'react'
import { useGetAllUsersQuery } from '../../api/usersApi'
import { setCurrentUser } from '../../app/currentUserSlice'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import Avatar from '../Avatar'

export default function Navbar() {
  const dispatch = useAppDispatch()
  const currentUser = useAppSelector((s) => s.currentUser.user)
  const { data: users = [] } = useGetAllUsersQuery()

  // Auto-select first user on load
  useEffect(() => {
    if (!currentUser && users.length > 0) {
      dispatch(setCurrentUser(users[0]))
    }
  }, [users, currentUser, dispatch])

  return (
    <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 flex-shrink-0">
      <div />
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-500">Acting as:</span>
        <div className="flex items-center gap-2">
          <select
            className="text-sm border border-gray-300 rounded-md px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={currentUser?.id ?? ''}
            onChange={(e) => {
              const user = users.find((u) => u.id === Number(e.target.value))
              if (user) dispatch(setCurrentUser(user))
            }}
          >
            {users.length === 0 && <option value="">Loading...</option>}
            {users.map((u) => (
              <option key={u.id} value={u.id}>
                {u.fullName} ({u.role})
              </option>
            ))}
          </select>
          {currentUser && <Avatar name={currentUser.fullName} size="sm" />}
        </div>
      </div>
    </header>
  )
}
